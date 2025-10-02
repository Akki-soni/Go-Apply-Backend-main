module.exports = [
  {
    step: 1,
    questions: [
      {
        id: "q1",
        text: "What is your highest level of education?",
        type: "single-choice",
        options: ["High School", "Bachelor's", "Master's", "PhD"],
      },
    ],
  },
  {
    step: 2,
    questions: [
      {
        id: "q2",
        text: "What is your field of study?",
        type: "text",
        options: [],
      },
    ],
  },
  // Add more steps/questions as needed
];
