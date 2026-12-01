type PriceTagProps = {
  amount: number;
};

function PriceTag({ amount }: PriceTagProps) {
  return (
    <span>
      {amount.toFixed(2)} €
    </span>
  );
}

export default PriceTag;
