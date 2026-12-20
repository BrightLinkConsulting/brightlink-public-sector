// Verbatim client testimonials — keep in sync with mikegwalker.com/call-with-mike.
// Do not paraphrase or shorten quotes; these are attributed to real people.
export interface Testimonial {
  quote: string
  name: string
  role?: string
  /** Square headshot in /public/images/testimonials. Set explicitly rather
   *  than derived from `name`, so renaming a person cannot silently break
   *  the image. */
  avatar: string
  featured?: boolean
}

export const testimonials: Testimonial[] = [
  {
    quote:
      'When I started working with Mike, I told him that I wanted to change the world. Not only was he on board, but he took my vision and made it even bigger. As I watched him work, I noticed something peculiar: he had a unique ability to make the vision plain and systematize it around targets so that more people could buy into it.\n\nToday, all of our organizations, on some level, run on a system that Mike has built or helped create. There is no one in the world I trust more when it comes to creating repeatable, step-by-step containers to house BIG, world-changing projects. What Mike does so well is what very few people can do: creating systems to expand your capacity for vision while increasing your odds of success.',
    name: 'Taylor Welch',
    avatar: '/images/testimonials/avatar-taylor-welch.png',
    role: 'CEO/Founder, Novos Network',
    featured: true,
  },
  {
    quote:
      'When it came time to add automation to my business, I am so grateful I found Michael to walk me through all the nooks and crannies, as well as big picture of what that entails. On the first phone call with him, I knew I was in the hands of someone who had expertise, and in two short months, he has gone above and beyond to make sure I have what I need to excel and expand my business. I would highly recommend him to any business owner in my scenario; seeing business success but ready for the next level.',
    name: 'Kim OHara',
    avatar: '/images/testimonials/avatar-kim-ohara.png',
    role: 'Book Coach to Best Sellers',
  },
  {
    quote:
      'Mike Walker is a straight-up genius when it comes to business... both in how to run it and how to become the kind of person who can lead at the highest level. He has this rare ability to drop one-liners that stop you in your tracks and completely shift the way you think. Anytime I’m hiring or looking for someone to elevate my business, I find myself thinking, “I need a Mike Walker”. If you have the chance to learn from him, take it. Your business will never be the same.',
    name: 'Marley Jaxx',
    avatar: '/images/testimonials/avatar-marley-jaxx.png',
    role: 'CEO, Jaxx Productions',
  },
  {
    quote:
      'Mike Walker’s approach to business is a game-changer for anyone looking to master the art of systems thinking. His ability to break down complex ideas into actionable insights makes his work an invaluable resource for consultants, business leaders, and problem-solvers alike. I have personally had the benefit of Mike’s expertise and cannot speak highly enough of his talent, passion and integrity.',
    name: 'Jackie Woodside',
    avatar: '/images/testimonials/avatar-jackie-woodside.png',
    role: 'CPC, MSW · NY Times Best Selling Author',
  },
  {
    quote:
      'Michael has been instrumental in the exponential growth of my business. His mentoring and upper level strategy has transformed my business into an agile and focused machine. If you’ve ever struggled with applying your subject matter expertise into a business venture, Michael is your man. Best business decision I ever made.',
    name: 'Yousef Badou',
    avatar: '/images/testimonials/avatar-yousef-badou.png',
    role: 'Founder, Emergence LLC',
  },
  {
    quote:
      'Mike has completely transformed both my life and my business. His expertise and support have streamlined my operations, increased efficiency, and unlocked new levels of growth I never thought possible. I can’t imagine what my business would be like without his guidance and expertise.',
    name: 'Iggy Odighizuwa',
    avatar: '/images/testimonials/avatar-iggy-odighizuwa.png',
    role: 'CEO, Charlie.ai',
  },
  {
    quote:
      'Mike has a real skill in helping visionaries create processes for transferring their expertise to their clients & those around them. Client Success is very important to us at AdOutreach & Mike has helped to share unique ways to better empower our clients to succeed.',
    name: 'Aleric Heck',
    avatar: '/images/testimonials/avatar-aleric-heck.png',
    role: 'CEO, AdOutreach',
  },
  {
    quote:
      'Mike Walker supercharged my business success. He doesn’t just talk about amplifying and monetizing your message—he actually delivers. After working with many so-called marketing ‘experts,’ Mike was the one who finally positioned me to dominate my industry. He’s one of my secret weapons, and I can’t recommend him highly enough.',
    name: 'Byron Rodgers',
    avatar: '/images/testimonials/avatar-byron-rodgers.png',
    role: 'CEO, Bravo Research Group',
  },
  {
    quote:
      'Mike Walker is the operational genius every visionary needs. While I’m dreaming big (and losing focus), he’s the one making sure I am taking the next best and correct step. He has consulted with me on offers, ads, teams, and mindset. And, he’s one of the best humans I know—he’s genuinely invested in seeing others win.',
    name: 'Tasha Blasi',
    avatar: '/images/testimonials/avatar-tasha-blasi.png',
    role: 'Fertility and IVF Consultant',
  },
  {
    quote:
      'Mike has a crazy ability to simplify all the complex pieces of growing a business - from operations to what it takes to keep clients happy. Personally, he’s been a game changer in bringing clarity to what felt insurmountable. If you’re serious about having a healthy business, absorb everything you can from him.',
    name: 'Josh Orr',
    avatar: '/images/testimonials/avatar-josh-orr.png',
    role: 'Founder, Capital Commerce',
  },
]

export const byName = (name: string) => testimonials.find((t) => t.name === name)!
