import type { Metadata } from "next";
import PolicyPage, { A, H2, P } from "@/components/PolicyPage";

export const metadata: Metadata = {
  title: "Disclaimer",
  description:
    "Dark Horse Healing Lodge rents space. Who is responsible for the events held here, and what this website can and cannot promise.",
  alternates: { canonical: "/disclaimer" },
};

export default function Disclaimer() {
  return (
    <PolicyPage title="Disclaimer" date="December 27, 2026">
      <H2>If you are in danger now</H2>
      <P>
        Nobody watches this website for emergencies. In Canada or the United States, call or text{" "}
        <A href="tel:988">988</A> at any hour. First Nations, Inuit and Métis people in Canada can
        call the Hope for Wellness Help Line at <A href="tel:+18552423310">1-855-242-3310</A>. If
        you are in immediate danger, call 911 or your local emergency number.
      </P>

      <H2>We rent the space</H2>
      <P>
        Dark Horse Healing Lodge is a venue. The people who rent it plan, lead and answer for their
        own events. When a teacher, healer or group holds something here, the work is theirs. We do
        not supervise it, and we do not check or endorse their training, claims or methods.
      </P>
      <P>
        If you are coming as a guest, put your questions about the event, the fees and the
        practitioner’s qualifications to the person who invited you.
      </P>

      <H2>Not a substitute for care</H2>
      <P>
        Nothing on this website is medical, psychological or legal advice. We describe the kinds of
        gatherings the space suits. That is not a claim that any of them will treat or cure a
        condition.
      </P>

      <H2>The land and the fire</H2>
      <P>
        This is a rural property with uneven ground, weather, wildlife, a loft reached by a metal
        staircase, and open fire. Dress for it, watch where you walk, and keep children close.
        Renters are responsible for their guests and must carry liability insurance, as the{" "}
        <A href="/book">booking page</A> explains.
      </P>

      <H2>Juniper</H2>
      <P>
        Juniper is an AI chatbot. AI makes mistakes, and it can state them with confidence. Its
        replies are not advice. Check anything that matters, such as a price or a date, on the page
        itself or with us.
      </P>

      <H2>Accuracy</H2>
      <P>
        We try to keep every page correct, and we fix mistakes when we find them. Rates are founding
        rates and are reviewed from time to time. A date is yours only once we have confirmed it
        with you. The website is provided as it is, without warranties of any kind, to the extent
        the law allows.
      </P>

      <H2>Links</H2>
      <P>
        Some pages link to other websites. We do not control them, and they set their own terms.
      </P>

      <H2>Legal limits</H2>
      <P>
        To the extent the law allows, we are not responsible for loss or harm that results from
        using this website or relying on what is written here. Some places do not allow that kind of
        limit. Where that is so, you keep every right the law gives you.
      </P>

      <H2>Changes and questions</H2>
      <P>
        Any change will be posted here with a new effective date. If something on this page is
        unclear, <A href="/contact">write to us</A>.
      </P>
    </PolicyPage>
  );
}
