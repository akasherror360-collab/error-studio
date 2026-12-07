import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { pageTitle } from "../../helper";
import Cta from "../Cta";
import PageHeading from "../PageHeading";
import Div from "../Div";
import Sidebar from "../Sidebar.jsx";
import Spacing from "../Spacing";
import blogDetailsHeroBg from "../../assets/images/blog_details_hero_bg.jpeg";
import ctaBg from "../../assets/images/cta_bg.jpeg";

export default function BlogDetails36() {
  pageTitle("Puberty Ceremony Photography Planning");
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <PageHeading
        title="Puberty ceremony photography planning"
        bgSrc={blogDetailsHeroBg}
        pageLinkText="Blog Details"
      />
      <Spacing lg="150" md="80" />
      <Div className="container">
        <Div className="row">
          <Div className="col-lg-8">
            <Div className="cs-post cs-style2">
              <Div className="cs-post_info">
                <Div className="cs-post_meta cs-style1 cs-ternary_color cs-semi_bold cs-primary_font">
                  <span className="cs-posted_by">7 Dec 2026</span>
                  <Link to="/blog" className="cs-post_avatar">
                    Shoot Tips
                  </Link>
                </Div>
                <h2 className="cs-post_title">Puberty Ceremony (Sadangu) Photography: A Planning Guide for Families in Cuddalore</h2>
                <p>The puberty ceremony, known in Tamil as sadangu or manjal neerattu vizha, and more formally as Ritu Kala Samskaram, is a coming-of-age function many families in Tamil Nadu celebrate when a girl wears the half-sari (pavadai dhavani) for the first time. It is one of the most photogenic family functions: silk pavadais, flowers, turmeric, and three generations in one hall. This guide helps you plan the photography side of the day, whether the function is at home or in a mandapam in or around Cuddalore.</p>
                <h3>What happens during the ceremony</h3>
                <p>Customs differ from family to family, so treat this as a general outline rather than a fixed script. In the common South Indian form of the ritual, the girl wears a half-sari during the first part of the ceremony, and her maternal uncle gifts her first full sari, which she changes into for the second half: the moment that marks her transition (source: Wikipedia, &quot;Ritu Kala Samskaram&quot;). The function is usually held at the girl's home, with relatives and friends attending and giving gifts. Many families also include a turmeric (manjal) application, kolam, a decorated seat or swing (oonjal), and a meal for guests.</p>
                <h3>When is a good time to schedule it?</h3>
                <p>Families generally fix the date with their family astrologer or elders, since the ceremony is tied to the girl's own milestone and muhurtham preferences. Once the date is fixed, booking your photographer and any decor one to three weeks ahead is a sensible suggestion. Closer dates can work for a small home function, but weekends and auspicious days fill up quickly during the wedding season months.</p>
                <h3>Moments worth planning for</h3>
                <p>A photo plan helps the day feel relaxed instead of rushed. Moments families commonly ask to have covered include:</p>
                <ul>
                  <li>The girl in her pavadai dhavani before guests arrive: these quiet portraits are often the favourites later.</li>
                  <li>The manjal (turmeric) application and the blessing of elders.</li>
                  <li>The gift of the first sari from the maternal uncle, and the change into the sari for the second half.</li>
                  <li>The decorated seat or oonjal with flowers and kolam: wide shots of the setup before the function starts.</li>
                  <li>Family group photos with grandparents, aunts and uncles. Large groups are easier to organise early in the event.</li>
                  <li>Candid moments with friends and cousins, which often become the most-shared photos of the day.</li>
                </ul>
                <h3>Planning the space for good photos</h3>
                <ul>
                  <li><strong>Light:</strong> If the function is at home, a spot near a window or in a well-lit hall helps portraits. For stage or seating decor, placing it so light falls on the girl's face rather than from behind her makes a visible difference.</li>
                  <li><strong>Background:</strong> A simple backdrop, such as flowers, a plain curtain, or traditional decor, keeps the focus on the family. Clearing plastic chairs and banners from directly behind the main seat is a small step with a big effect on photos.</li>
                  <li><strong>Timing:</strong> A suggested flow is to finish the girl's solo and family portraits before guests arrive, then move into ceremony coverage. For a morning muhurtham, keeping the first hour for portraits and the next two to three hours for the function and group photos is a workable plan for many families.</li>
                  <li><strong>Comfort:</strong> The function can run long, and the girl is at the centre of it. Short breaks between portrait sets keep the photos natural.</li>
                </ul>
                <h3>Half-sari or full sari: photograph both</h3>
                <p>The ceremony has two distinct looks: the half-sari in the first half and the full sari after the change. Plan portraits in both outfits if the schedule allows, since families often print one of each for the album. A separate half-sari photoshoot on a different day is also something some families choose, which takes the time pressure off the function day itself.</p>
                <h3>Closing note</h3>
                <p>A sadangu is a one-day function, but the photos stay with the family for decades. The half-sari portraits are often placed next to the girl's wedding photos years later. A little planning around light, background and timing goes a long way. If you are planning a puberty ceremony in Cuddalore or nearby and want to discuss coverage, you can reach Error Studio on WhatsApp or call <a href="tel:+919944036606">+91 99440 36606</a>. You can also look through our <Link to="/portfolio">portfolio</Link> and <Link to="/blog">blog</Link> to see more of our work.</p>
              </Div>
            </Div>
          </Div>
          <Div className="col-xl-3 col-lg-4 offset-xl-1">
            <Spacing lg="0" md="80" />
            <Sidebar />
          </Div>
        </Div>
      </Div>
      <Spacing lg="150" md="80" />
      <Div className="container">
        <Cta
          title="Let’s discuss making <br /><i>Memories together</i>"
          btnText="Apply For Meeting"
          btnLink="/contact"
          bgSrc={ctaBg}
        />
      </Div>
    </>
  );
}
