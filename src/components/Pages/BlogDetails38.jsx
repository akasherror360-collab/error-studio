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

export default function BlogDetails38() {
  pageTitle("Wedding Album Sizes Explained");
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <PageHeading
        title="Wedding album sizes explained"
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
                  <span className="cs-posted_by">14 Dec 2026</span>
                  <Link to="/blog" className="cs-post_avatar">
                    Wedding Guide
                  </Link>
                </Div>
                <h2 className="cs-post_title">Wedding album sizes explained: what 12x36, 12x30 and 12x24 actually mean</h2>
<p>Album sizes confuse almost everyone the first time. A studio says "12x36" and it sounds like a book that is three feet wide. It is not. Indian studios describe an album by the size of the open spread, so a 12x36 album measures 12 x 18 inches when it is closed and 12 x 36 inches when it is opened flat (source: <a href="https://psdalbum.in/blog/wedding-album-sizes-india/" target="_blank" rel="noopener noreferrer">PSD Album, wedding album sizes in India</a>). This guide explains what the common sizes mean, what they are usually chosen for, and the questions worth asking before you order.</p>

<h3>How an album size is written</h3>
<p>The number pair gives the height first and the full open width second. Each sheet you design is one spread: the left page and the right page together, with the fold in the middle. A 12x36 spread folds at 18 inches, which gives two 12x18 pages (source: <a href="https://inviteflix.com/guides/12x36-album-size-guide/" target="_blank" rel="noopener noreferrer">InviteFlix, 12x36 album size guide</a>). Some labs quote the closed book size instead of the spread, so it is worth confirming which one is meant before files are prepared. Getting this wrong is one of the common causes of a file being rejected at the lab (source: PSD Album).</p>

<h3>The sizes you will hear most often</h3>
<ul>
<li><strong>12x36</strong> (12x18 book): the most common wedding album size in India. Wide spreads suit panoramic and traditional layouts.</li>
<li><strong>12x30</strong> (12x15 book): slightly more compact and often more economical than 12x36.</li>
<li><strong>12x24</strong> (12x12 square book): a squarer book that suits modern, minimal layouts, and a common choice for pre-wedding and smaller albums.</li>
<li><strong>10x30</strong> (10x15 book): a lighter option, often used for parent albums or reception albums.</li>
<li><strong>14x40</strong> (14x20 book): a premium large-format size. Impressive, and heavy to handle.</li>
</ul>
<p>The size names and the closed book sizes above follow the same two guides cited earlier. What each size is usually chosen for is the part that varies from studio to studio, so treat that list as a starting point for the conversation rather than a rule.</p>

<h3>Pixels, for anyone preparing files</h3>
<p>At 300 DPI, which is the resolution print labs generally expect, pixels are simply inches multiplied by 300. On that basis a 12x36 spread is 10800 x 3600 pixels, a 12x30 spread is 9000 x 3600, a 12x24 spread is 7200 x 3600, and a single 12x18 page is 5400 x 3600 (both sources above give the same figures). At 200 DPI, which some labs accept for large prints, the 12x36 spread becomes 7200 x 2400 pixels. Below roughly 150 DPI a print starts to look soft (source: InviteFlix).</p>

<h3>The fold, the edges and the safe area</h3>
<p>Two areas lose content no matter how careful the design is: the centre fold and the trimmed edges. The middle of the spread is the binding, so a face or a line of text placed across it can disappear into the fold. Labs also trim a small amount from all four edges, and the exact bleed differs between labs, so it is worth asking for their figure rather than assuming one. A practical habit from the guides above is to keep faces and text at least half an inch inside the edges, and to let backgrounds run to the edge so trimming leaves no white line.</p>

<h3>Choosing a size</h3>
<p>A few questions settle it faster than browsing samples:</p>
<ul>
<li><strong>How many photos matter?</strong> Larger spreads hold more photos without crowding. A 12x36 sheet can carry one hero photo with several supporting frames around it.</li>
<li><strong>What is the budget?</strong> Cost rises with size, paper and the number of sheets, so the same photo count can land at very different prices.</li>
<li><strong>Who will hold it?</strong> A 14x40 album is a statement piece and heavy. Parent albums are often smaller copies of the main book.</li>
<li><strong>What suits the photos?</strong> Wide spreads suit panoramic and traditional layouts; a square book suits a minimal, modern look.</li>
</ul>

<h3>Questions worth asking before you order</h3>
<ul>
<li>Is the quoted size the open spread or the closed book?</li>
<li>How many sheets, and how many photos per sheet on average?</li>
<li>What paper and cover options are included at that price?</li>
<li>Do you receive the layered files, or only the printed book?</li>
<li>What bleed and safe margin should the design keep?</li>
</ul>

<h3>If you design albums yourself</h3>
<p>If you design albums yourself, we have ready-to-edit 12x36 PSD templates you can download and use: <a href="https://errorcreatives.errorstudio.in/next/store/12x36-muslim-wedding-pad/" style={{ textDecoration: "underline" }}>https://errorcreatives.errorstudio.in/next/store/12x36-muslim-wedding-pad/</a></p>

<h3>Closing note</h3>
<p>Album size is one of the few decisions in wedding photography that you live with for decades, and it is mostly a matter of matching the book to the photos and to the shelf it will sit on. If you are planning a wedding album in Cuddalore or nearby and want to talk through sizes, sheet counts and printing, you can reach Error Studio on WhatsApp or call +91 99440 36606 (+919944036606). You can also look through our portfolio and blog to see more of our work.</p>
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

