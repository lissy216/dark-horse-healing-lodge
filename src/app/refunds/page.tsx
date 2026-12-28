import type { Metadata } from "next";
import PolicyPage, { A, H2, LI, P, UL } from "@/components/PolicyPage";

export const metadata: Metadata = {
  title: "Refund Policy",
  description:
    "The cancellation terms for renting Dark Horse Healing Lodge: full refund at seven days or more, half between three and seven days, none inside 72 hours.",
  alternates: { canonical: "/refunds" },
};

export default function RefundPolicy() {
  return (
    <PolicyPage title="Refund Policy" date="December 27, 2026">
      <H2>If you cancel your booking</H2>
      <UL>
        <LI>Seven days or more before your booking: a full refund.</LI>
        <LI>Three to seven days before: half of your booking total is refunded.</LI>
        <LI>Less than 72 hours before: no refund. The full booking fee is forfeited.</LI>
      </UL>
      <P>
        To cancel, email{" "}
        <A href="mailto:hello@darkhorsehealinglodge.com">hello@darkhorsehealinglodge.com</A> or call{" "}
        <A href="tel:+16136083048">(613) 608-3048</A> as soon as you know. These are the same terms
        shown on the <A href="/book">booking page</A>.
      </P>

      <H2>If there is a burn ban</H2>
      <P>
        Fire pit bookings depend on City of Ottawa burn bans. If a ban is in effect on your date, we
        will cancel the booking with a full refund or move it to another date at no charge.
      </P>

      <H2>If the house rules are broken</H2>
      <P>
        We may end a booking that breaks the house rules or the law, and the rental fee is not
        refunded.
      </P>

      <H2>Cleaning fee</H2>
      <P>
        A $50 cleaning fee may be charged after your event, only if the space needs more than our
        usual cleaning. Most renters never see it.
      </P>

      <H2>Tickets to an event held here</H2>
      <P>
        If you bought a ticket or paid a practitioner for something at the lodge, that payment went
        to the organizer. Ask them for their refund terms. We cannot refund money we did not
        receive.
      </P>

      <H2>Your rights</H2>
      <P>
        Nothing here takes away a right you have under consumer protection law where you live,
        including Ontario’s Consumer Protection Act.
      </P>

      <H2>Changes and questions</H2>
      <P>
        Any change will be posted here with a new effective date. It will not change the terms of
        something you have already paid for. For anything else, <A href="/contact">write to us</A>.
      </P>
    </PolicyPage>
  );
}
