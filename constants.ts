
import { Question } from './types';

export const QUESTIONS: Question[] = [
  {
    question: "What was the first form of 'money' used in ancient civilizations?",
    options: ["Gold coins", "Seashells", "Bartering goods", "Paper notes"],
    correctAnswerIndex: 2,
  },
  {
    question: "Which country is credited with creating the first paper money?",
    options: ["Greece", "Rome", "China", "Egypt"],
    correctAnswerIndex: 2,
  },
  {
    question: "The term 'dollar' originates from a silver coin called the:",
    options: ["Florin", "Thaler", "Sovereign", "Ducat"],
    correctAnswerIndex: 1,
  },
  {
    question: "What does 'fiat money' mean?",
    options: [
      "Money backed by gold",
      "Money with a picture of a car",
      "Money valuable by government decree",
      "Money used only for international trade",
    ],
    correctAnswerIndex: 2,
  },
    {
    question: "What is the primary purpose of a central bank?",
    options: [
      "Printing all the money for the world",
      "Managing a nation's currency and money supply",
      "Providing personal loans to citizens",
      "Investing in the stock market",
    ],
    correctAnswerIndex: 1,
  },
];

export const QUESTION_TIME_LIMIT_S = 20; // seconds
