import type { Metadata } from "next";
import PolicyPage, { A, H2, LI, P, UL } from "@/components/PolicyPage";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "What darkhorsehealinglodge.com learns about you, what it is used for, who helps handle it, and how to see, correct or delete it.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPolicy() {
  return (
    <PolicyPage title="Privacy Policy" date="December 27, 2026">
      <H2>The short version</H2>
      <P>
        You can look around this whole website without telling us who you are. We learn about you
        when you write, call, book, or talk with Juniper. We use what you give us to answer you and
        to host your event. We do not sell it, rent it, or use it for advertising.
      </P>

      <H2>What you send us</H2>
      <P>
        The <A href="/contact">contact form</A> asks for your name, your email address, a subject
        and your message. A phone number is optional.
      </P>
      <P>
        The booking inquiry form on the <A href="/events">events page</A> also asks what kind of
        event you are planning, your preferred date, how long you need, and how many people you
        expect. All of it arrives in our inbox, and we use it to check the date and reply. Sending
        an inquiry does not put you on a mailing list.
      </P>
      <P>
        If you go ahead, we keep what the booking needs: the dates, the payment record, and the
        insurance and permit papers you send us. No payment is taken on this website.
      </P>

      <H2>Your guests</H2>
      <P>
        If you are renting the lodge, please send us only what we ask for about your guests. We do
        not need their names or their health details.
      </P>

      <H2>Juniper, the website chatbot</H2>
      <P>
        Juniper is an AI chatbot, not a person. What you type is sent through Vercel’s AI Gateway to
        Anthropic, whose Claude model writes the replies. Those companies process the text to answer
        you, under their own privacy policies, and may keep it for a limited time to watch for
        abuse. We do not save your conversations, and they are gone from your screen when you close
        or reload the page.
      </P>
      <P>
        Please do not type anything you would not want a service provider to process, such as health
        details or card numbers.
      </P>

      <H2>Counting visits</H2>
      <P>
        We use two tools from Vercel, the company that hosts this website: Web Analytics and Speed
        Insights. They tell us how many people visit, which pages are read, roughly where visitors
        are, what kind of device they use, and how quickly the pages load. Neither one sets a
        cookie. We see totals, never names.
      </P>

      <H2>Who helps us</H2>
      <P>These companies handle information for us, each under its own privacy policy:</P>
      <UL>
        <LI>
          Vercel hosts this website, counts visits, and carries Juniper’s messages through its AI
          Gateway.
        </LI>
        <LI>Resend delivers the messages this website sends by email.</LI>
        <LI>Our email provider stores what arrives in our inbox.</LI>
        <LI>Anthropic provides the AI model that writes Juniper’s replies.</LI>
        <LI>Google supplies the map on the contact page.</LI>
      </UL>
      <P>
        Some of them store or process information outside Canada, including in the United States,
        where that country’s laws apply to it. We do not give your information to anyone else unless
        you ask us to or the law requires it.
      </P>

      <H2>How long we keep it</H2>
      <P>
        We keep messages for as long as we need them to help you, and then delete them. Payment
        records are kept for at least six years because Canadian tax law requires it.
      </P>

      <H2>Your choices and rights</H2>
      <P>
        Ask, and we will tell you what we hold about you, send you a copy, correct it, or delete it,
        unless the law says we must keep it. We answer within 30 days. We may need to confirm that
        you are who you say you are.
      </P>
      <P>
        The person in charge of protecting personal information is the CEO of the company named at
        the top of this page. If you are not satisfied with our answer, you can complain to the{" "}
        <A href="https://www.priv.gc.ca/">Office of the Privacy Commissioner of Canada</A> or, in
        Quebec, to the <A href="https://www.cai.gouv.qc.ca/">Commission d’accès à l’information</A>.
      </P>

      <H2>Keeping it safe</H2>
      <P>
        Pages and forms are sent over an encrypted connection, and only the people who need your
        information can open it. No system is perfect. If something goes wrong that puts you at real
        risk of harm, we will tell you.
      </P>

      <H2>Children</H2>
      <P>
        This website is meant for adults. We do not knowingly collect information from children
        under 13. If you think a child has sent us something, tell us and we will delete it.
      </P>

      <H2>Changes to this policy</H2>
      <P>
        Any change will be posted here with a new effective date. If a change affects how we use
        information we already hold, we will tell the people it affects.
      </P>

      <H2>Contact</H2>
      <P>
        Use the <A href="/contact">contact form</A> or email{" "}
        <A href="mailto:hello@darkhorsehealinglodge.com">hello@darkhorsehealinglodge.com</A>. The{" "}
        <A href="/cookies">cookies policy</A> covers what is stored in your browser.
      </P>
    </PolicyPage>
  );
}
