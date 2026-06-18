import { Expedition, BlogPost, AdminLog } from "../types";

export const initialExpeditions: Expedition[] = [
  {
    id: "exp-1",
    title: "THROUGH THE MIST: ELK MIGRATION",
    description: "Following the ancient paths of the Roosevelt Elk through the rain-soaked corridors of the Hoh Rainforest. Our team documented unprecedented herd behavior and migratory route shifts.",
    category: "NORTHERN RANGE",
    tag: "predators",
    date: "October 14, 2024",
    species: "Cervus canadensis",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDpvl2uvWFraVG50dYcwHRFxx2RaLrKZOHdtzwRCHtxNMmovXvFXnI1YIgM2vZ_rwq93kE_whrBCgHuqsQBs6JWQXixD6xuDD7LOCQGT60TeRO76RO5vtj7-gEHymPYpixwn69DzEUKHXw8ZzrOEdQ6JasBf-dT5NraJDpzkB4p4gO_07zEY1MnPv69LPTNwE4LmpXjnLT-ZvNl0BpZj1buMItgCK62lSckpvSw32vZPnG-Tb5rvEPlr-B7aGJXlta5JTARFcOliWOj",
    location: "Hoh Rainforest, WA"
  },
  {
    id: "exp-2",
    title: "THE GOLDEN GUARDIANS",
    description: "An altitude-defying study of nesting patterns among Golden Eagles in the High Sierras. We braved 40mph ridge winds to capture high-definition photographs and verify the population health of the first hatchlings.",
    category: "SUMMIT PEAKS",
    tag: "avian",
    date: "October 02, 2024",
    species: "Aquila chrysaetos",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCIBBb9b6QfydkRHazvYTLPeLKavUPERK24FVWGcFo_yPthRynlJYp9juV2-z-Su7oUAHakbhv1jLF4Jh5oTR3EHpnKa7-AxT8CEFIXJV-1POYruTwhwlKRo8szbD6t8A4_EZPmRBoyQ1mOC-z65BZiSxd-6uTvZnOO913oYdNE71D4v72LVMu-Hcpxbn1poTdZcL7ZmksjBdjvdTXWs7QIjlTxuLNcmD2LMSgSNCtvC2DfWtXj7nhuu_TSCbVqDNw33sY2aDgmQjHW",
    location: "Sierra Nevada, CA"
  },
  {
    id: "exp-3",
    title: "SHADOWS IN THE FERN",
    description: "A deep-dive into the reintroduction of predator species in low-lying valleys. Witness the delicate balance between local ecology and the apex hunter, documenting prey-predator dynamics on infrared trails.",
    category: "HIDDEN VALLEY",
    tag: "conservation",
    date: "September 28, 2024",
    species: "Canis lupus",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAnN-94gd2Hsn1cgzQ5LXU3WdNKGqSCdQtLVnhKFydgJYVdkGIIsxkN6tm1S_Y0NHTzIGPk6BG2EBMStK5fhrEPKjtgR9AWsHHSw6XmYoHuuu7ttRgtJ-dwzTn9mxzFlg8ONZVp9E6Z3DUinZdzt8JdwA9ZbblsnSA2m8CF6RN0IidUNYJ6-XtBOnFcss-PQ3KPKELgXlFAq6Cfyw0yH_g9Ih2rD4hQSCw4mIHepmCeNw5p2h6QUK-ZCeF01dQsjRCAmqg6u6nf-rj3",
    location: "Hidden Valley Basin, OR"
  }
];

export const initialBlogPosts: BlogPost[] = [
  {
    id: "blog-1",
    title: "Keeping a Proper Field Journal",
    excerpt: "Our lead explorer shares the essential components of a robust wildlife log, from coordinate tracking to precise anatomical sketching.",
    content: "The field journal is more than a record; it is the vital bridge between modern science and raw nature. In this guide, we dive deep into the taxonomy of a perfect field noteentry. Discover how to document environmental baselines, read topographic slope lines, map animal behavioral charts, and master standard anatomical sketches. We provide practical strategies for weatherproofing your notebook, calibrating GPS compass alignments, and archiving files for durable future study.",
    category: "Technique",
    tags: ["Technique", "Journaling"],
    date: "June 24, 2024",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBbmIcVzHY8jPZR9YAWjIiwqqElEGMvMFahTlZJ6FWNMX7qL83NFza7B2nDgzZh083wbifR7P6ubzZdQKvS_2TL6W5L6rtjQvYOTPExWoqXTK_dLRPr38UvynrAkBBo6mljH00lcSNYSCmWhtg8YhoCHUVdYUtFO0I_B75WFrenzMt8sGkCCfdPSBbKYeHvgxB9Y-40BDTr-cMByV_GXzPwqCoHtbEkoDwp0hadBT_bqT2kDelEgWXwFhgW4Er9VqqSiHCiu03K7ohg",
    author: "Elena Vasquez, Head Ranger"
  },
  {
    id: "blog-2",
    title: "Ghost of the Ridges",
    excerpt: "Twelve days of silent tracking culminate in a breathtaking four-second encounter with the elusive high-altitude hunter.",
    content: "Up in the oxygen-deprived elevations of alpine ranges, survival is a quiet affair. Our research team established automated cameras and braved blizzard conditions for nearly two weeks. On day twelve, a mature male snow leopard emerged from beneath a ridge rock, locking eyes with our team for four precious seconds. This log outlines our geographical telemetry, mapping the extreme elevations of their rocky territories and analyzing prey abundance indicators.",
    category: "Rare Sightings",
    tags: ["Rare Sightings"],
    date: "June 18, 2024",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBaKVi5QurjfzTCc5pxewoQ5fT5RoEHAmtNpIrbSiZZUl4tKWF14jaeTGlEWA_4M235XmULt9xI0yICRgqtCwfTa_7pj5nWVdokYZqAfv9fF5NDhzd1YbgAs3Iytm1aWMuuFI1LvvhmehsQXQLQ3vfIFxH8htnNqxYKwW8yG_vFYP0d7asibYHu0bXhyTZNTHrlshl_2tA1fTVY8fgIYZOiUD7qBlGnEMHJMsBx5Y1jOqyv7S3b-34eRddPmYfBPt8l44-FUSt4K_bw",
    author: "Marcus Vance, Wildlife Tracker"
  },
  {
    id: "blog-3",
    title: "Nocturnal Rhythms",
    excerpt: "What happens when the sun sets? We deploy infrared camera traps to capture the secret life of the midnight pack.",
    content: "Nightfall shifts the wilderness rules entirely. Predators become shadows, and prey adapts with silent steps. Our 'Night Watch' project involved placing high-sensitivity infrared and thermal image-capture rigs across critical corridors. We compiled hundreds of hours of raw footage, capturing cooperative hunting tactics and territory patrols executed by the wolves under the pure canopy of midnight.",
    category: "Night Watch",
    tags: ["Night Watch"],
    date: "May 30, 2024",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAvKhzO4wWTwdcOdA8aSeXa0JOX7eeIVXVQa4kXGsmbb1sfyf1MKoM4gzKwR3go1WKzf9s7cASfjg3r-_T8kNaS-3GRzlsimeS_NuZmq-tOoBvffyi-9hvAr8LVqcUmonBC7NFJirTVFeZ8ITSc64qDERsj5gUdDnmnvbPmfoiF5PoO3Gc5QOEyKOjGacHldXDk-2mHQ6cCQs7ZvPdFXAyo0qrFjGbQB7QKkNhZxxHdK7Covl_vGsd2IuvbPnMVndFQML9mKSpUvTWV",
    author: "Clara Finch, Nocturnal Ecologist"
  },
  {
    id: "blog-4",
    title: "Waterways as Lifeblood",
    excerpt: "Analyzing the impact of riparian restoration projects on native fish populations and downstream ecosystems.",
    content: "A healthy river is a silver thread holding thousands of species together. This field note details our three-year study of river flow restorations. By introducing natural timber check structures and native marsh plants, we witnessed dramatic decreases in toxic runoff, stabilized erosion banks, and a huge rebound of native trout populations, breathing fresh life back into complex web dynamics.",
    category: "Conservation",
    tags: ["Conservation"],
    date: "May 15, 2024",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCiR__F85yWLPQ9O-J3mUm09pLgTRuLMi0QheA_9gBvW_UP3XOE5zr6sCGT1-69B2GEKWCGER4Wwdm6lT9UFLNHUyVaI7qiH6aaqV1bxJAoWwID4au5vjlLsjjz5zJ3HEtwx2q5C7MRnUHik6cW2Vcke1hJKdYHjmEyYvbFJ30Hb5OaAGA9hFi4UryeajScCJa2m2Shl5AdzfwJf9i47iJM2q7aCAhhiDOA6381A7akJU4tw60COYstTr44Fw8vRjI2ZLkgm_bw5Z_x",
    author: "Liam Thorne, Hydrologist"
  },
  {
    id: "blog-5",
    title: "The Hands that Heal",
    excerpt: "Profiling the volunteers who spend their weekends replanting charred forests in the wake of the summer fires.",
    content: "After devastating mountain fires, nature's reset button can use a helping hand. ESU Wildlife's green workforce is composed of hundreds of volunteers. We spent thirty weekends planting high-resilience ponderosa pine seedlings and sowing native field grass under layer coverings to rebuild the biological bedrock of the forest, showing how micro-actions create landscapes.",
    category: "The Pack",
    tags: ["The Pack"],
    date: "May 08, 2024",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCdswyaRk__EuglPv_koA-H4mS9K9_1cqHYC9riBmIr_Ueu1ZaIxaj0HoBH7WBdNSqclC8u1Eb8IfIaP0YSXS9nQiLeao_IG3s4QcXGh8alC7Zo6zqwfsQU9USVS1a51sGqQLKHBI6NDaIJoWx2zFclcqecr0DUwEH9NAdW4oTIBPeBtKnD1dxdnOFEfXN8CF3Sr3lcjQ-TmdTc1OEajR-gzygAQQKhEVKLdDGUh21iHUTZoocHc6nDi0A07jEQROwEmkgMt0m0GAGV",
    author: "Zarah Vance, Volunteer Coordinator"
  },
  {
    id: "blog-6",
    title: "Avian Sovereignty",
    excerpt: "The history of raptor rehabilitation and the symbolic importance of the hawk in local indigenous oral histories.",
    content: "Birds of prey are kings of the wind. In this specialized retrospective, we trace the deep cultural history of hawk tracking, pair it with modern recovery clinic standards, and read traditional oral histories detailing their spiritual guardianship over northern mountain passes. A majestic, authentic study of avian grace.",
    category: "Legacy",
    tags: ["Legacy"],
    date: "April 29, 2024",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBkNaZfRM455l3Av9ozHSQ_PmtKZSxfwgmodYJtXNYd0Vp7XHziD0DWZHlQkjJ4UcfVQJT-nJi09aqdaEURWDLpNjGvSkBybdYxpuGWlTvD9ZlNODEgwNXccOGjh3L-IKThbp3E6s3Y4775HiP29aAecw1_ZgW-ao6Tpo5W-9JJwDaWe39nTpbFMOcLipwxlGMF9Oz9jg7RcFGFR_a9M-BT92vZmys2bWny9IgiVbD8eHALQKU8YMVA9ZYiWswvu7aiGeDPe5K2ExLH",
    author: "Chief Ronen Tallfeather, Historian"
  }
];

export const initialRecentExpeditions = [
  {
    id: "rec-1",
    title: "The Misty Peaks Migration",
    description: "Following the seasonal movement of the Roosevelt Elk across the rugged northern ridges of the Cascades.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCbhcysroElzuVAIpqd52tOp1Y2NTbk8ATykXPOGfly6YqO5smLA7xf68UT5bj6-tNTjhmTx-YxjDxP2lrpxsWTmBb7cBoLZNWCkVS2JvJFgaH53PNxeGNyeRIE83Z3ljRig8JBhEVOpfzRK2cCRJGesMe9EOaUdshroombD08JyvR2zHvdQNwbUt_syrNDQUqFC8ZQ93Ub6stLXHSNVJSCb7VuBz2LHUotg9MCYYPZb6iKMDdhz-SnPZZcmu40LYpC-SUXPTOSbFTm",
    date: "JUNE 24, 2024"
  },
  {
    id: "rec-2",
    title: "Micro-Worlds: Forest Floor",
    description: "Exploring the complex biodiversity existing within a single square meter of old-growth temperate rainforest.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBpUVl6rA4GIHhjCzac_9DxBO-oQabDd3FuUChtRH8Fu4EVR-yToFgh_SIQHVZMO9MP5tLg9VonMgKhEqBXmJZJN-wvLAaejtmdHefpdN-rxURgyOBEcY3W4PD6qPbJQjzDqZxQ9YDUbAw-yD5PguWnxw9pddAmcoWQbP-MH0Uyh-T-orVh3E8fJeXj2tf_p4X-RjASLfqquwPSdoTB3rH_H3b_zEOShP9u2Gjyq12oel-2mWRDWYQ7kLcRj-RMBrPqd-GKvCGD3dcI",
    date: "JUNE 18, 2024"
  },
  {
    id: "rec-3",
    title: "Sentinel of the Coast",
    description: "Tracking the nesting patterns of predatory seabirds along the jagged basalt cliffs of the Pacific corridor.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAOqqM2JYvRWujoxwtB_hCQH5JlGD7D9Jzv65DnxaRcqo8Hf1u8bhi14z5v7Szmya-p1QAn_BKL2VocMtdul4i8ASl1YnCmVw13Wx4EXX_pHiMtr9wNx3KfPkRXO_PtnisA95ImtSdD6LoTlfC0Q0iPVmmOcMx_JGWMNYqeay8RXLnpzKRr94PSyKZHOFKFCrwqIfEq1n4Yz5NYOb9hdt9EJfZ-ikwkQRE4mT1GPL6e1Qe_lV4Nk5986GQhGO1CQVRFrYryhGuAPefJ",
    date: "MAY 30, 2024"
  }
];

export const initialAdminLogs: AdminLog[] = [
  {
    id: "0921",
    title: "The Midnight Prowl",
    subtitle: "Tracking Cougars in the High Sierra",
    category: "PREDATORS",
    date: "Oct 24, 2024",
    status: "Active",
    notes: "Cougar activity spiked near water sources. Automated captures active."
  },
  {
    id: "0920",
    title: "Alpine Flora Revival",
    subtitle: "Spring Bloom Analysis",
    category: "BOTANICAL",
    date: "Oct 22, 2024",
    status: "Reviewed",
    notes: "Analyzed blooming density in High Alpine Meadows. Temperature correlation is distinct."
  },
  {
    id: "0918",
    title: "Migration Pathways",
    subtitle: "Northbound Elk Herds",
    category: "MIGRATION",
    date: "Oct 18, 2024",
    status: "Active",
    notes: "Herd successfully crossed the river pass without incidents."
  },
  {
    id: "0915",
    title: "Shadows of the Deep",
    subtitle: "River Otters of the Bend",
    category: "AQUATIC",
    date: "Oct 15, 2024",
    status: "Completed",
    notes: "Surveyed riparian nests. Clean, non-disrupted habitats recorded."
  }
];
