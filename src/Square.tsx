type SquareProps = {
  handlePlayerTurn: () => void;
  value: "X" | "O" | null;
};

export const Square = ({ handlePlayerTurn, value }: SquareProps) => {
  return (
    <>
      <button className="square" onClick={() => handlePlayerTurn()}>
        {value}
      </button>
    </>
  );
};
