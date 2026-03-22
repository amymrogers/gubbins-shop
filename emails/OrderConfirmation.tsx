import {
  Html,
  Head,
  Body,
  Text,
  Section,
  Row,
  Column,
} from "@react-email/components";
import Stripe from "stripe";
import { colors } from "./styles";

interface OrderConfirmationProps {
  items: Stripe.LineItem[];
  details: Stripe.Checkout.Session.CustomerDetails | null;
}

export default function OrderConfirmation({
  items = [],
  details = null,
}: OrderConfirmationProps) {
  return (
    <Html>
      <Head />
      <Body
        style={{
          backgroundColor: colors.bg,
          fontFamily: "sans-serif",
          padding: "20px",
        }}
      >
        <Text style={{ fontSize: "20px", color: colors.dark }}>
          {`Thank you for your order!`}
        </Text>
        <Text style={{ color: colors.dark }}>
          Here is a summary of what I will send you:
        </Text>

        <Section style={{ width: "100%", borderCollapse: "collapse" }}>
          <Row style={{ borderBottom: `1px solid ${colors.dark}` }}>
            <Column style={headerCell}>Item</Column>
            <Column style={{ ...headerCell, textAlign: "right" }}>Qty</Column>
            <Column style={{ ...headerCell, textAlign: "right" }}>Price</Column>
          </Row>
          {items.map((item) => (
            <Row
              key={item.id}
              style={{ borderBottom: `1px solid ${colors.light}` }}
            >
              <Column style={cell}>{item.description}</Column>
              <Column style={{ ...cell, textAlign: "right" }}>
                {item.quantity}
              </Column>
              <Column style={{ ...cell, textAlign: "right" }}>
                {formatPrice(item.amount_total, item.currency)}
              </Column>
            </Row>
          ))}
        </Section>
      </Body>
    </Html>
  );
}

function formatPrice(amount: number, currency?: string | null) {
  return new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: currency ?? "GBP",
  }).format(amount / 100);
}

const headerCell: React.CSSProperties = {
  padding: "8px",
  fontWeight: 600,
  fontSize: "14px",
  color: colors.dark,
};

const cell: React.CSSProperties = {
  padding: "8px",
  fontSize: "14px",
  color: colors.dark,
};
