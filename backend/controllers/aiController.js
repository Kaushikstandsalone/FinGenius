import { GoogleGenerativeAI } from '@google/generative-ai';
import Expense from '../models/Expense.js';
import Income from '../models/Income.js';
import fs from 'fs';

// Initialize Gemini API
const getGenAI = () => new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export const chatWithAI = async (req, res) => {
  try {
    const { message } = req.body;
    
    // Fetch context data
    const expenses = await Expense.find({ user: req.user._id }).sort({ date: -1 }).limit(50);
    const incomes = await Income.find({ user: req.user._id }).sort({ date: -1 }).limit(20);

    const context = `
      You are "FinGenius AI", an expert personal finance assistant. 
      You are helping a user named ${req.user.name}.
      Their monthly income is approximately ${req.user.monthlyIncome} ${req.user.currency}.
      
      Here are their recent expenses (JSON):
      ${JSON.stringify(expenses)}
      
      Here are their recent incomes (JSON):
      ${JSON.stringify(incomes)}
      
      User's query: ${message}
      
      Provide a concise, helpful, and personalized response based on their financial data.
      Format the response in Markdown.
    `;

 const genAI = getGenAI();
const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
const result = await model.generateContent(context);
    const response = await result.response;
    const text = response.text();

    res.json({ reply: text });
  } catch (error) {
    console.error('AI Chat Error:', error);
    res.status(500).json({ message: 'Failed to communicate with AI Assistant' });
  }
};

export const scanReceipt = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No receipt image uploaded' });
    }

    const genAI = getGenAI();
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
    
    // Read file to base64
    const imagePart = {
      inlineData: {
        data: fs.readFileSync(req.file.path).toString("base64"),
        mimeType: req.file.mimetype
      },
    };

    const prompt = `
      Analyze this receipt image. Extract the following information and return ONLY a JSON object (no markdown, no backticks).
      - title: Store name or brief description
      - amount: Total amount (number only)
      - category: Categorize this into one of: 'Food', 'Travel', 'Shopping', 'Bills', 'Entertainment', 'Healthcare', 'Education', 'Other'
      - date: Date of the transaction (ISO format)
      
      Example output:
      {
        "title": "Starbucks",
        "amount": 12.50,
        "category": "Food",
        "date": "2023-10-25T10:00:00Z"
      }
    `;

    const result = await model.generateContent([prompt, imagePart]);
    const response = await result.response;
    const text = response.text();
    
    // Clean up uploaded file
    fs.unlinkSync(req.file.path);

    try {
      const parsedData = JSON.parse(text);
      res.json(parsedData);
    } catch (e) {
      console.log('Failed to parse AI JSON:', text);
      res.status(500).json({ message: 'Failed to parse receipt data. AI did not return valid JSON.' });
    }
  } catch (error) {
    console.error('Receipt Scan Error:', error);
    res.status(500).json({ message: 'Failed to scan receipt' });
  }
};
