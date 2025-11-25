import React, { useEffect, useState } from "react";

const chars = "!<>-_\\/[]{}—=+*^?#________";

const ScrambleText = ({ text }) => {
     const [output, setOutput] = useState([]);

     useEffect(() => {
          let frame = 0;
          const queue = [];

          for (let i = 0; i < text.length; i++) {
               queue.push({
                    from: text[i] === " " ? " " : "",
                    to: text[i],
                    start: Math.floor(Math.random() * 100),
                    end: Math.floor(Math.random() * 100) + 100,
                    char: null,
               });
          }

          const update = () => {
               const result = [];
               let complete = 0;

               for (let i = 0; i < queue.length; i++) {
                    const { from, to, start, end } = queue[i];

                    if (frame >= end) {
                         complete++;
                         result.push(to);
                    } else if (frame >= start) {
                         if (!queue[i].char || Math.random() < 0.7) {
                              queue[i].char =
                                   chars[Math.floor(Math.random() * chars.length)];
                         }
                         result.push(queue[i].char);
                    } else {
                         result.push(from);
                    }
               }

               setOutput(result);

               if (complete !== queue.length) {
                    frame++;
                    requestAnimationFrame(update);
               }
          };

          update();
     }, [text]);

     return (
          <span className="scrambled-output">
               {output.map((ch, idx) => (
                    <span
                         key={idx}
                         className="scramble-char"
                    >
                         {ch === " " ? "\u00A0" : ch}
                    </span>
               ))}
          </span>
     );
};

export default ScrambleText;