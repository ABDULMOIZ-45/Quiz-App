// import { useMemo } from "react";

// export const Options = ({
//   groupName,
//   correctAnswer,
//   incorrectAnswers,
//   onAnswer,
//   answer,
// }) => {
//   const allOptions = useMemo(() => {
//     return [...incorrectAnswers, correctAnswer].sort(() => Math.random() - 0.5);
//   }, [correctAnswer, incorrectAnswers]);
//   const handleOption = (value) => {
//     onAnswer(value);
//   };
//   return (
//     <div>
//       {allOptions.map((option, index) => {
//         return (
//           <div
//             key={index}
//             className={`flex items-center justify-start gap-3 p-3 rounded-xl border-2 cursor-pointer transition ${
//               answer === option
//                 ? "bg-blue-100 border-blue-500"
//                 : "bg-gray-50 border-gray-200 hover:border-blue-300"
//             }`}
//           >
//             <input
//               type="radio"
//               name={groupName}
//               value={option}
//               checked={answer === option}
//               onChange={() => handleOption(option)}
//             />
//             <label>{option}</label>
//           </div>
//         );
//       })}
//     </div>
//   );
// };

// components/Options.jsx
import { useMemo } from "react";

export const Options = ({
  groupName,
  correctAnswer,
  incorrectAnswers,
  onAnswer,
  answer,
}) => {
  const allOptions = useMemo(() => {
    return [...incorrectAnswers, correctAnswer].sort(
      () => Math.random() - 0.5
    );
  }, [correctAnswer, incorrectAnswers]);

  return (
    <div className="grid gap-3">
      {allOptions.map((option, index) => (
        <label
          key={index}
          className={`flex items-center justify-start gap-3 p-3 rounded-xl border-2 cursor-pointer transition ${
            answer === option
              ? "bg-blue-100 border-blue-500"
              : "bg-gray-50 border-gray-200 hover:border-blue-300"
          }`}
        >
          <input
            type="radio"
            name={groupName}
            value={option}
            checked={answer === option}
            onChange={() => onAnswer(option)}
            className="hidden"
          />
          <span className="text-gray-800" dangerouslySetInnerHTML={{ __html: option }} />
        </label>
      ))}
    </div>
  );
};
