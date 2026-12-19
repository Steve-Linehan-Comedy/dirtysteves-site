/* ==========================================================================
   STEVE LINEHAN — SITE CONTENT
   --------------------------------------------------------------------------
   This is the ONLY file you need to edit to update the website.

   To ADD A SHOW: copy one of the { ... } blocks in "shows", paste it,
   and change the details. Keep the commas between blocks.
   Dates are written YEAR-MONTH-DAY, e.g. "2026-12-31".
   Shows disappear from the site automatically after their date passes.

   To ADD A PHOTO: put the image file in the "photos" folder, then add a
   line at the TOP of the "photos" list below, e.g.
     { src: "photos/my-pic.jpg", caption: "Hi" },
   The home page shows the first two rows of photos (so the newest ones);
   "See all photos" opens photos.html with every photo.

   To add a "Show info" button that opens a flyer, put the flyer in "photos"
   and add  flyer: "photos/the-flyer.jpg"  to that show.

   Leave ticketUrl as "" if there's no ticket link. Add ticketHint: "..."
   to show a short note under a show (e.g. if the ticket page lists the headliner).
   ========================================================================== */

const SITE = {
  name: "Steve Linehan",
  tagline: "Stand-up comedy. Not for your Grandma. Maybe for your Grandma. What the hell, bring your Grandma.",
  realName: "Steve Linehan",
  instagram: "sl4par",
  facebook: "https://www.facebook.com/steve.linehan.7",
  youtube: "https://www.youtube.com/@stevelinehan22/videos",
  bookingEmail: "steve@stevelinehancomedy.com",
  heroImage: "photos/onstage-blazer.jpg", // big photo at the top of the page
  headshot: "photos/headshot.jpg", // e.g. "photos/headshot.jpg" — leave "" to show a placeholder

  // Each paragraph is its own line in quotes.
  bio: [
    "New England based comedian utilizing quick wit, creative mind and self-deprecating awareness to entertain audiences of all ages throughout the region. Born and raised in a large Irish Catholic family setting whereby love, loyalty, friendship and perhaps a hint of alcoholism ruled the roost on a daily basis.",
    "Steve's creative style and warming stage presence have audience members laughing from start to finish. Steve quickly ingrained himself in the local comedy scene by becoming one of the top show hosts in the industry.",
    "His experience in hosting and opening shows creates a fun, energetic environment while setting the tone of the show for some of the top national headlining acts in the country. He has recently worked on shows with comedy legends Lenny Clarke, Don Gavin, Steve Sweeney, Juston McKinney, Christine Hurley, Frank Santorelli and many, many others.",
  ],

  // venue, time and ticketUrl are optional. Leave "" if unknown.
  shows: [
    { date: "2026-11-07", city: "Salisbury, MA", venue: "Wicked Funny Comedy Club at the Hungry Traveler", time: "8:00 PM (doors 7:00)", note: "Featuring · Merrimack Valley's Funniest Person Contest · $20", ticketUrl: "https://wickedfunnysalisbury.com", flyer: "photos/flyer-nov7-salisbury.jpg" },
    { date: "2026-11-14", city: "Uxbridge, MA", venue: "Spanky's Comedy at The Polish Hall, 217 Mendon St", time: "8:00 PM", note: "Hosting · Headliner Frank Santorelli (The Sopranos) · $30", ticketUrl: "https://checkout.square.site/merchant/MLEGYX97KWR8P/checkout/XHUQKONEAFEMHKR74KY5JX35", ticketHint: "The ticket page is titled \"Spanky's Comedy Presents Frank Santorelli\". Steve is hosting this show.", flyer: "photos/flyer-nov14-uxbridge.jpg" },
    { date: "2026-11-19", city: "Pembroke, MA", venue: "Private Fundraising Event", time: "", note: "Private event · Not open to the public", ticketUrl: "" },
    { date: "2026-11-20", city: "Wakefield, MA", venue: "Old Timers Night at the West Side Social Club, 4 Harrington Court", time: "Comedy 8:30 PM (doors 6:30, dinner 7:30)", note: "Special guest with Paul D'Angelo · Steak & bean dinner · Free for WSSC members / guests $25", ticketUrl: "", flyer: "photos/flyer-nov20-wakefield.jpg" },
    { date: "2026-11-21", city: "Hudson, NH", venue: "Hudson Comedy Night at the Community Center, 12 Lions Ave", time: "8:30 PM (doors 7:00)", note: "Adults only · $18 per ticket or tables of 8 · BYOB food & drinks · 50/50 raffle", ticketUrl: "https://hudsonnh.recdesk.com/Community/Program/Detail?programId=453", ticketHint: "Tickets are sold through the Town of Hudson Recreation page as \"Comedy Night Tickets\". It usually sells out, so buy ahead. Refunds only until Nov 15." },
    { date: "2026-11-27", city: "Turners Falls, MA", venue: "Montague Elks 2521, 1 Elks Ave", time: "7:30 PM (doors 6:30)", note: "With Dave Andrews & Dan Gill · Adults only · $20 advance / $25 cash at door", ticketUrl: "", flyer: "photos/flyer-nov27-turnersfalls.jpg" },
    { date: "2026-11-28", city: "Swampscott, MA", venue: "Wicked Funny Comedy Night at The Dory, 153 Humphrey St", time: "8:00 PM (doors 6:00)", note: "Paul D'Angelo Thanksgiving Weekend Comedy Special · With Chris Pennie · Host Max Emmerich · $25", ticketUrl: "https://swampscottcfpa.com", ticketHint: "Tickets are on the Swampscott Center for the Performing Arts site, listed as Paul D'Angelo's Thanksgiving Weekend Comedy Special.", flyer: "photos/flyer-nov28-swampscott.jpg" },
    { date: "2026-12-06", city: "Middleborough, MA", venue: "Tailgating at the Boro of Laughs, The Alley Theatre", time: "1:00 PM", note: "Patriots vs. Bills pregame comedy · With Steve Sweeney, Barry Wilson & Greg Thomas · $32 · Food & drinks served", ticketUrl: "mailto:burtwoodschool@aol.com?subject=Tickets%20for%20Boro%20of%20Laughs%20Dec%206", ticketHint: "Tickets: email burtwoodschool@aol.com, or scan the Venmo code on the flyer (tap Show info).", flyer: "photos/flyer-dec6-middleborough.jpg" },
    { date: "2026-12-12", city: "Portsmouth, NH", venue: "McCue's Comedy Club, 580 Portsmouth Traffic Circle", time: "7:30 PM", ticketUrl: "https://www.eventbrite.com/e/king-of-boston-comedy-steve-sweeney-tickets-2004632233975?aff=oddtdtcreator", ticketHint: "The Eventbrite page is titled \"King of Boston Comedy: Steve Sweeney\"." },
    { date: "2026-12-19", city: "Milford, MA", venue: "Spanky's Comedy Christmas Holidaze Show at The Comedy Church, 23 Pine St", time: "8:00 PM", note: "Hosting · Headliner Artie Januario \"The Pharmacist\" · With Tony Moschetto, Paul Corwin Jr & Tank · $25 · Cash bar", ticketUrl: "https://events.massivetix.com/e/holidaze", ticketHint: "The MassiveTix page is titled \"Spanky's Comedy Christmas Holidaze Show Featuring Artie Januario\" and lists the venue as First UU Church (The Comedy Church). Steve is hosting this show.", flyer: "photos/flyer-dec19-milford.jpg" },
    { date: "2026-12-31", city: "Danvers, MA", venue: "Hoppin' NYE Bash at the DoubleTree Hilton, 50 Ferncroft Rd", time: "6:00 PM doors · Comedy 8:15 PM", note: "Hosting · Comedy headliner Paul Gilligan · Jay Buckley & The All Star Band · Buffet, dance party & champagne toast · 21+", ticketUrl: "https://www.eventbrite.com/e/doubletree-hilton-danvers-hoppin-new-years-eve-party-tickets-2004380767833", flyer: "photos/flyer-dec31-danvers.jpg" },
    { date: "2027-01-16", city: "Portsmouth, NH", venue: "McCue's Comedy Club, 580 Portsmouth Traffic Circle", time: "7:30 PM", note: "", ticketUrl: "" },
    { date: "2027-01-21", city: "Cumberland, RI", venue: "The Tap, 1225 Mendon Road", time: "7:00 PM", note: "", ticketUrl: "" },
    { date: "2027-01-23", city: "Haverhill, MA", venue: "OG's Comedy Club at Oriental Garden, 400 Lowell Ave", time: "7:00 PM (doors 6:00)", note: "Headliner Mike Donovan · With Jay Gillespie & Liam McGurk · $20 advance, $25 at door · 21+ · Food & bar all night", ticketUrl: "", ticketHint: "Tickets: scan the QR code on the flyer (tap Show info) or call Oriental Garden at 978-233-9920.", flyer: "photos/flyer-jan23-haverhill.jpg" },
    { date: "2027-01-29", city: "Methuen, MA", venue: "The Irish Cottage, 17 Branch St", time: "7:30 PM", note: "", ticketUrl: "" },
    { date: "2027-02-25", city: "Tewksbury, MA", venue: "Kyoto Komedy, 1487 Main St", time: "8:00 PM (doors 6:30)", note: "With Kevin Farley (Tommy Boy, The Waterboy, Joe Dirt) · One night only · $25 · Full menu before & during the show", ticketUrl: "", ticketHint: "Tickets: scan the QR code on the flyer (tap Show info).", flyer: "photos/flyer-feb25-tewksbury.jpg" },
    { date: "2027-03-19", city: "Saugus, MA", venue: "Kowloon Komedy at The Kowloon Restaurant, 948 Broadway", time: "8:00 PM", note: "", ticketUrl: "" },
    { date: "2027-03-25", city: "Tewksbury, MA", venue: "Kyoto Komedy Fundraiser, 1487 Main St", time: "8:00 PM (doors 6:30)", note: "Headliner Frank Santorelli (The Sopranos) · With Chris Pennie · Benefits the Jamey Cutelis Memorial Scholarship · $35", ticketUrl: "", ticketHint: "Tickets: scan the QR code on the flyer (tap Show info).", flyer: "photos/flyer-mar25-tewksbury.jpg" },
    { date: "2027-03-26", city: "Sanford, ME", venue: "Smitty's Entertainment, 1327 Main St", time: "8:00 PM", note: "", ticketUrl: "" },
    { date: "2027-04-02", city: "Fairlee, VT", venue: "Lake Morey Comedy Weekend at Lake Morey Resort, 82 Clubhouse Road", time: "8:00 PM", note: "Night 1 of 2 (Fri Apr 2 & Sat Apr 3)", ticketUrl: "" },
    { date: "2027-04-03", city: "Fairlee, VT", venue: "Lake Morey Comedy Weekend at Lake Morey Resort, 82 Clubhouse Road", time: "8:00 PM", note: "Night 2 of 2 (Fri Apr 2 & Sat Apr 3)", ticketUrl: "" },
  ],

  photos: [
    { src: "photos/flyer-mar25-tewksbury.jpg", caption: "Mar 25: Kyoto Komedy Fundraiser with Frank Santorelli, Tewksbury MA" },
    { src: "photos/flyer-feb25-tewksbury.jpg", caption: "Feb 25: Kyoto Komedy with Kevin Farley, Tewksbury MA" },
    { src: "photos/giggles-onstage.jpg", caption: "On stage at Giggles" },
    { src: "photos/holiday-party-selfie.jpg", caption: "Holiday show" },
    { src: "photos/with-a-friend-2.jpg", caption: "With a friend" },
    { src: "photos/flyer-dec19-milford.jpg", caption: "Dec 19: Spanky's Comedy Christmas Holidaze Show, The Comedy Church, Milford MA" },
    { src: "photos/flyer-dec31-danvers.jpg", caption: "Dec 31: CPF Productions Hoppin' NYE Bash, DoubleTree Hilton Danvers MA" },
    { src: "photos/flyer-dec6-middleborough.jpg", caption: "Dec 6: Tailgating at the Boro of Laughs, The Alley Theatre, Middleborough MA" },
    { src: "photos/flyer-nov20-wakefield.jpg", caption: "Nov 20: Old Timers Night at the West Side Social Club, Wakefield MA" },
    { src: "photos/flyer-nov28-swampscott.jpg", caption: "Nov 28: Wicked Funny Comedy Night at The Dory, Swampscott MA" },
    { src: "photos/flyer-nov7-salisbury.jpg", caption: "Nov 7: Merrimack Valley's Funniest Person Contest, Salisbury MA" },
    { src: "photos/flyer-nov14-uxbridge.jpg", caption: "Nov 14: Spanky's Comedy Fall Series, Uxbridge MA" },
    { src: "photos/flyer-nov27-turnersfalls.jpg", caption: "Nov 27: Comedy Show at Montague Elks, Turners Falls MA" },
    { src: "photos/steve-onstage.jpg", caption: "On stage" },
    { src: "photos/onstage-blazer.jpg", caption: "Mid-bit" },
    { src: "photos/winners-circle.jpg", caption: "The Winners Circle Comedy Room" },
    { src: "photos/crowd-selfie.jpg", caption: "Packed house" },
    { src: "photos/backstage-selfie.jpg", caption: "Backstage" },
    { src: "photos/cpf-stage.jpg", caption: "On stage at a CPF Productions show" },
    { src: "photos/kowloon-komedy.jpg", caption: "Kowloon Komedy" },
    { src: "photos/the-tap-irish-pub.jpg", caption: "The Tap Irish Pub" },
    { src: "photos/outdoor-show.jpg", caption: "Outdoor show crowd" },
    { src: "photos/with-comics-group.jpg", caption: "With fellow comics" },
    { src: "photos/backstage-2.jpg", caption: "Green room" },
    { src: "photos/after-show-1.jpg", caption: "After the show" },
    { src: "photos/after-show-2.jpg", caption: "Out at a show" },
    { src: "photos/gala-night.jpg", caption: "Night out at a comedy event" },
    { src: "photos/with-a-friend.jpg", caption: "With a friend" },
  ],
};
