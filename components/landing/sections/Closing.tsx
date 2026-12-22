import { Brand } from "@/components/Brand";
import { CurrentYear } from "@/components/CurrentYear";
import { CONSENT_LONG } from "@/lib/content";
import { CERATEC_URL, PHONE_DISPLAY, PHONE_TEL } from "@/lib/site";
import { DrawerButton, WhatsAppLink } from "../Actions";
import { LeadForm } from "../LeadForm";

export function Enquire() {
  return (
    <section className="enquire" id="enquire" aria-label="Register your interest">
      <div className="enquire__left">
        <p className="kicker kicker--light">Register Your Interest</p>
        <h2 className="display">
          Every great decision
          <br />
          <em>leaves a lasting mark.</em>
        </h2>
        <p className="enquire__lede">
          Get priority access to inventory, floor plans and the early advantage offer before public launch.
        </p>
        <div className="enquire__contact">
          <a href={PHONE_TEL} data-hover>
            <span>Call</span>
            {PHONE_DISPLAY}
          </a>
          <DrawerButton intent="visit" className="enquire__visit">
            <span>Site Visit</span>Book a visit &rarr;
          </DrawerButton>
          <a href={CERATEC_URL} target="_blank" rel="noopener" data-hover>
            <span>Visit</span>ceratecgroup.com
          </a>
          <p className="enquire__site">
            <span>Site</span>Codename Greater Kharadi, Awhalwadi, Pune
          </p>
        </div>
      </div>

      <LeadForm
        formName="Enquire section"
        idPrefix="f"
        id="leadForm"
        withEmail
        withConfig
        withToken
        bindSelection
        consentText={CONSENT_LONG}
        submitLabel="Get Early Access"
      />
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer__top">
        <Brand href="#top" label="Ceratec Group" large />
        <p className="footer__big">
          GREATER <span className="script">Kharadi</span>
        </p>
      </div>
      <div className="footer__bottom">
        <p className="footer__legal">
          *Prices mentioned are indicative starting prices on carpet area and exclude stamp duty, registration, GST,
          maintenance and other applicable charges. Carpet areas, price ranges, the proposed school, amenities,
          specifications and plans are subject to approvals and may change. Distances are approximate. Renders,
          masterplan and images are artist&rsquo;s impressions or AI-generated for representation only. Offer terms
          apply. MahaRERA Registration No.: <span className="tbd">[to be updated]</span>.
        </p>
        <div className="footer__row">
          <p className="footer__copy">
            &copy; <CurrentYear /> Ceratec Group &middot;{" "}
            <a href={CERATEC_URL} target="_blank" rel="noopener">
              www.ceratecgroup.com
            </a>{" "}
            &middot; <a href={PHONE_TEL}>{PHONE_DISPLAY}</a>
          </p>
          <p className="footer__credit">
            Designed &amp; developed by{" "}
            <a href="https://firsteconomy.com/" target="_blank" rel="noopener">
              First Economy
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

export function Dock() {
  return (
    <div className="dock" role="navigation" aria-label="Quick actions">
      <a href={PHONE_TEL}>Call</a>
      <WhatsAppLink>WhatsApp</WhatsAppLink>
      <DrawerButton intent="visit" className="dock__primary">
        Book Site Visit
      </DrawerButton>
    </div>
  );
}
