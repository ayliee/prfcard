interface CardLabelProps {
  children: string;
}

export function CardLabel({ children }: CardLabelProps) {
  return <h2 className="card-label">{children}</h2>;
}
