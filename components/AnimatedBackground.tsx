import React, { useEffect, useState } from "react";

const codeElements = [
  "const AI = () => {}",
  "export default App",
  "async function",
  "useState()",
  "useEffect()",
  "API.post()",
  "=> return",
  "MongoDB.find()",
  "FastAPI.get()",
  "OpenAI.chat()",
  "React.FC",
  "automation()",
  "workflow.run()",
  "AI.process()",
];

export const AnimatedBackground: React.FC = () => {
  const [elements, setElements] = useState<
    Array<{
      id: number;
      text: string;
      x: number;
      delay: number;
    }>
  >([]);

  useEffect(() => {
    const newElements = Array.from({ length: 8 }, (_, i) => ({
      id: i,
      text: codeElements[Math.floor(Math.random() * codeElements.length)],
      x: Math.random() * 100,
      delay: Math.random() * 20,
    }));
    setElements(newElements);
  }, []);

  return (
    <div className="floating-elements">
      {elements.map((element) => (
        <div
          key={element.id}
          className="floating-code"
          style={{
            left: `${element.x}%`,
            animationDelay: `${element.delay}s`,
          }}
        >
          {element.text}
        </div>
      ))}
    </div>
  );
};
