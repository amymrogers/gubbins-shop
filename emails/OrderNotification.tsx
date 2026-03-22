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

interface OrderNotificationProps {
  items: Stripe.LineItem[];
  email: string | null
  details: Stripe.Checkout.Session.CollectedInformation | null
}

export default function OrderNotification({
  items = [],
  email,
  details,
}: OrderNotificationProps) {
  const name = details?.shipping_details?.name;
  const address = details?.shipping_details?.address;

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
          New order received
        </Text>

        <Text style={{ color: colors.dark, fontWeight: 600 }}>Customer</Text>
        <Text style={{ color: colors.dark, margin: "0" }}>
          {name ?? "Unknown"}
        </Text>
        <Text style={{ color: colors.dark, margin: "0" }}>
          {email ?? "No email"}
        </Text>

        {address && (
          <>
            <Text style={{ color: colors.dark, fontWeight: 600, marginTop: "16px" }}>
              Shipping address
            </Text>
            <Text style={{ color: colors.dark, margin: "0" }}>
              {[
                address.line1,
                address.line2,
                address.city,
                address.state,
                address.postal_code,
                address.country,
              ]
                .filter(Boolean)
                .join(", ")}
            </Text>
          </>
        )}

        <Text style={{ color: colors.dark, fontWeight: 600, marginTop: "16px" }}>
          Items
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
