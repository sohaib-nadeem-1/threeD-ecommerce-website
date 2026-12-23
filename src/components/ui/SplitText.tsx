/** Splits text into masked letters. Animate `.char` from the parent. */
export function SplitText({ text }: { text: string }) {
  return (
    <span aria-hidden>
      {text.split(" ").map((word, w) => (
        <span key={`${word}-${w}`}>
          {w > 0 && " "}
          <span className="inline-block whitespace-nowrap">
            {word.split("").map((letter, i) => (
              <span key={i} className="char-mask">
                <span className="char">{letter}</span>
              </span>
            ))}
          </span>
        </span>
      ))}
    </span>
  );
}
