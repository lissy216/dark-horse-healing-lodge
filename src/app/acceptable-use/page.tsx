import type { Metadata } from "next";
import PolicyPage, { A, H2, LI, P, UL } from "@/components/PolicyPage";

export const metadata: Metadata = {
  title: "Acceptable Use Policy",
  description:
    "What you may do with darkhorsehealinglodge.com, and what we ask you not to do.",
  alternates: { canonical: "/acceptable-use" },
};

export default function AcceptableUsePolicy() {
  return (
    <PolicyPage title="Acceptable Use Policy" date="December 27, 2026">
      <H2>The agreement</H2>
      <P>
        By using this website you agree to follow this policy. If you cannot agree to it, please do
        not use the website.
      </P>

      <H2>What you are welcome to do</H2>
      <UL>
        <LI>Read every page and share links to them.</LI>
        <LI>Send your guests the address, the rates and the house rules.</LI>
        <LI>Use the name of the lodge to say where your event is being held.</LI>
        <LI>Ask us for photographs if you want to advertise an event you have booked here.</LI>
      </UL>
      <P>
        For anything beyond that, including reprinting, recording, translating or selling,{" "}
        <A href="/contact">ask first</A>.
      </P>

      <H2>What is not allowed</H2>
      <UL>
        <LI>
          Breaking the law through this website, or using it to help someone else break it.
        </LI>
        <LI>Threatening, harassing or demeaning anyone.</LI>
        <LI>Pretending to be another person, or to speak for Dark Horse Healing Lodge.</LI>
        <LI>Sharing someone else’s private information without their consent.</LI>
        <LI>
          Copying the photographs of the lodge and the land, and the writing on this website, and
          passing them off or selling them as your own.
        </LI>
      </UL>

      <H2>Writing to us</H2>
      <P>
        The forms on this website are for people who want to reach us. Do not use them for spam,
        bulk advertising or automated messages, and do not enter another person’s email address as
        if it were yours.
      </P>

      <H2>Juniper</H2>
      <P>
        Juniper is an AI chatbot that answers questions about this website. Please do not try to
        trick it into harmful replies, run it with a script, or use it as a free tool for unrelated
        work. We limit how many messages can be sent, and we may block anyone who abuses it.
      </P>

      <H2>At the lodge itself</H2>
      <P>
        This policy is about the website. The rules for the lodge and the land, including sound,
        parking, smoking, alcohol and fire, are the house rules on the{" "}
        <A href="/book">booking page</A>.
      </P>

      <H2>The website itself</H2>
      <P>
        Do not attack this website, flood it with traffic, upload malicious code, or test it for
        weaknesses without our written permission. If you find a security problem, please{" "}
        <A href="/contact">tell us privately</A> before telling anyone else.
      </P>

      <H2>If this policy is broken</H2>
      <P>
        We may delete messages, block access, and report serious matters to the police. We may also
        take legal action to recover what the damage cost us.
      </P>

      <H2>The law that applies</H2>
      <P>
        This policy is governed by the laws of Ontario and the federal laws of Canada that apply
        there. It does not take away any right that the law where you live says you cannot give up.
      </P>

      <H2>Changes to this policy</H2>
      <P>Any change will be posted here with a new effective date.</P>
    </PolicyPage>
  );
}
