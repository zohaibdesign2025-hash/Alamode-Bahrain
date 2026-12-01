interface PaymentStripProps {
  variant?: 'light' | 'dark';
}

export default function PaymentStrip({ variant = 'light' }: PaymentStripProps) {
  const src =
    variant === 'dark'
      ? '/assets/payment-logos-lineup-dark.png'
      : '/assets/payment-logos-lineup.png';

  return (
    <div className="inline-flex max-w-full items-center">
      <img
        src={src}
        alt="Accepted payment methods: VISA, MasterCard, VISA Debit, JCB, benefit, PayGCC, Knet, mada, American Express, Apple Pay"
        className="h-[26px] w-auto max-w-full object-contain sm:h-[30px]"
      />
    </div>
  );
}
