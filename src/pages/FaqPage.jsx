import { Cta, Faq, PageHero } from "../components/Ui.jsx";
import { faqs } from "../data/content.js";

export default function FaqPage() {
  return (
    <>
      <PageHero title={["Questions,", "answered."]} text="Can't find yours? Send it through the contact page." />
      <section className="gx sec"><Faq items={faqs} /></section>
      <Cta title={["Still", "curious?"]} label="Contact us" to="/contact" />
    </>
  );
}
