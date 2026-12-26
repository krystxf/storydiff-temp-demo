export const Price = ({ amount, was }: { amount: string; was?: string }) => (
  <p>
    {was && <s>{was}</s>} <strong>{amount}</strong>
  </p>
);
