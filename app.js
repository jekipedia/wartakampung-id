import { ComponentRegistry, DOMRenderer, AioApp } from "@aio-ui/core";
import { HashRouter } from "@aio-ui/router";
import { HttpService } from "@aio-ui/http-service";
import { AnimationsService } from "@aio-ui/animations";

/** Generated from preset.json — edit the preset, not this file. */
const PRESET = {
  "id": "wartakampung-id",
  "presetSchema": 1,
  "engine": {
    "range": "^0.3.4",
    "resolved": "0.3.4"
  },
  "model": "blog",
  "theme": "default",
  "colorTheme": "Violaris",
  "site": {
    "name": "wartakampung.id",
    "locale": "id",
    "tagline": "Kabar warga, agenda desa, dan pengumuman penting dalam satu kanal.",
    "seo": {
      "title": "Warta Kampung — Berita dan Agenda Desa",
      "description": "Portal berita lokal kampung: kegiatan warga, pengumuman desa, dan agenda terbaru. Dikelola redaksi warga agar informasi desa mudah diakses.",
      "keywords": [
        "berita kampung",
        "warta desa",
        "agenda desa",
        "kegiatan warga",
        "pengumuman desa",
        "berita lokal"
      ]
    }
  },
  "pages": [
    {
      "id": "home",
      "route": "/",
      "label": "Beranda",
      "content": {
        "div#menu": {
          "builder": "menu",
          "isRoot": true,
          "config": {
            "position": "top"
          },
          "content": {
            "brand": {
              "label": "wartakampung.id",
              "href": "/"
            },
            "navigations": [
              {
                "label": "Beranda",
                "href": "/"
              },
              {
                "label": "Blog",
                "href": "/blog"
              },
              {
                "label": "Artikel",
                "href": "/blog/:id"
              },
              {
                "label": "Tentang",
                "href": "/tentang"
              }
            ]
          }
        },
        "section#hero": {
          "content": {
            "p.eyebrow": {
              "content": "Kanal berita warga kampung"
            },
            "h1.title": {
              "content": "Kabar kampung, langsung dari warganya"
            },
            "p.description": {
              "content": "wartakampung.id menyajikan kegiatan warga, pengumuman desa, dan agenda kampung supaya setiap informasi sampai ke tetangga, tanpa kabar yang simpang siur."
            },
            "img.media": {
              "attrs": {
                "src": "",
                "alt": ""
              }
            },
            "div.actions": {
              "content": {
                "a.action": {
                  "attrs": {
                    "href": "/blog"
                  },
                  "content": "Baca berita terbaru"
                }
              }
            }
          }
        },
        "section#benefits": {
          "content": {
            "p.eyebrow": {
              "content": "Yang kamu dapat di sini"
            },
            "div#benefits": {
              "builder": "carousel",
              "isRoot": true,
              "config": {
                "animation": "slide"
              },
              "content": [
                {
                  "title": "Informasi dari sumber langsung",
                  "desc": "Setiap kabar berangkat dari warga, pengurus RT/RW, atau perangkat desa yang terlibat langsung di lapangan.",
                  "image": ""
                },
                {
                  "title": "Agenda desa yang rapi",
                  "desc": "Jadwal kerja bakti, posyandu, dan musyawarah warga tersusun jelas sehingga mudah dicek kapan saja.",
                  "image": ""
                },
                {
                  "title": "Pengumuman penting",
                  "desc": "Perubahan jadwal layanan, informasi bantuan, dan pemberitahuan desa diumumkan lewat kanal ini.",
                  "image": ""
                },
                {
                  "title": "Bahasa yang sederhana",
                  "desc": "Berita ditulis ringkas dan apa adanya, tanpa istilah rumit, agar semua warga bisa memahami.",
                  "image": ""
                }
              ]
            }
          }
        },
        "section#about": {
          "content": {
            "h2.title": {
              "content": "Kanal berita yang tumbuh dari kampung"
            },
            "p.description": {
              "content": "Warta Kampung dikelola Siti Rahayu bersama warga yang rutin menulis dan mendokumentasikan kegiatan lingkungan. Kami percaya informasi desa paling akurat ketika datang dari orang yang terlibat langsung, bukan dari kabar yang berpindah dari mulut ke mulut."
            },
            "img.media": {
              "attrs": {
                "src": "",
                "alt": ""
              }
            }
          }
        },
        "section#cta": {
          "content": {
            "h2.title": {
              "content": "Ada kegiatan atau pengumuman yang perlu disampaikan?"
            },
            "p.description": {
              "content": "Kirim catatan, foto, atau usulan liputan ke redaksi. Kami bantu merapikan informasinya agar mudah dibaca warga lain."
            },
            "div.actions": {
              "content": {
                "a.action": {
                  "attrs": {
                    "href": "mailto:redaksi@wartakampung.id"
                  },
                  "content": "Kirim ke redaksi"
                }
              }
            }
          }
        }
      },
      "modules": [
        "animations",
        "http"
      ]
    },
    {
      "id": "posts",
      "route": "/blog",
      "label": "Blog",
      "content": {
        "div#menu": {
          "builder": "menu",
          "isRoot": true,
          "config": {
            "position": "top"
          },
          "content": {
            "brand": {
              "label": "wartakampung.id",
              "href": "/"
            },
            "navigations": [
              {
                "label": "Beranda",
                "href": "/"
              },
              {
                "label": "Blog",
                "href": "/blog"
              },
              {
                "label": "Artikel",
                "href": "/blog/:id"
              },
              {
                "label": "Tentang",
                "href": "/tentang"
              }
            ]
          }
        },
        "div#intro": {
          "builder": "section",
          "isRoot": true,
          "content": [
            {
              "title": "Semua kabar dari kampung",
              "text": "Kumpulan berita, pengumuman, dan agenda desa yang sudah tayang. Pilih kabar yang ingin kamu baca, atau telusuri dari yang paling baru."
            }
          ]
        },
        "div#posts": {
          "builder": "article",
          "isRoot": true,
          "content": [
            {
              "title": "Kerja Bakti Bersihkan Saluran Irigasi RT 04",
              "excerpt": "Warga turun sejak pagi membersihkan tiga titik saluran yang tersumbat. Dua titik selesai, sisanya dilanjutkan pekan depan.",
              "date": "16 Desember 2026",
              "href": "/blog/kerja-bakti-saluran-irigasi-rt-04"
            },
            {
              "title": "Posyandu Balita Kembali Dibuka Setiap Rabu",
              "excerpt": "Jadwal layanan kembali normal setelah libur akhir tahun. Orang tua bisa membawa anak tanpa perlu mendaftar lebih dulu.",
              "date": "12 Desember 2026",
              "href": "/blog/jadwal-posyandu-balita"
            },
            {
              "title": "Musyawarah Desa Bahas Rencana Anggaran Tahun Depan",
              "excerpt": "Warga diundang hadir untuk menyampaikan usulan prioritas pembangunan di lingkungan masing-masing.",
              "date": "8 Desember 2026",
              "href": "/blog/musyawarah-desa-anggaran"
            },
            {
              "title": "Lampu Jalan Kampung Mulai Dipasang Bertahap",
              "excerpt": "Pemasangan dimulai dari gang utama, lalu dilanjutkan ke jalan lingkungan dalam beberapa pekan ke depan.",
              "date": "2 Desember 2026",
              "href": "/blog/pemasangan-lampu-jalan"
            },
            {
              "title": "Pasar Murah Warga Digelar Akhir Bulan",
              "excerpt": "Sembako dan kebutuhan rumah tangga dijual dengan harga lebih ringan di halaman balai desa.",
              "date": "25 November 2026",
              "href": "/blog/pasar-murah-warga"
            }
          ]
        }
      },
      "modules": [
        "http"
      ]
    },
    {
      "id": "post",
      "route": "/blog/:id",
      "label": "Artikel",
      "content": {
        "div#menu": {
          "builder": "menu",
          "isRoot": true,
          "config": {
            "position": "top"
          },
          "content": {
            "brand": {
              "label": "wartakampung.id",
              "href": "/"
            },
            "navigations": [
              {
                "label": "Beranda",
                "href": "/"
              },
              {
                "label": "Blog",
                "href": "/blog"
              },
              {
                "label": "Artikel",
                "href": "/blog/:id"
              },
              {
                "label": "Tentang",
                "href": "/tentang"
              }
            ]
          }
        },
        "div#intro": {
          "builder": "section",
          "isRoot": true,
          "content": [
            {
              "title": "Kerja Bakti Bersihkan Saluran Irigasi RT 04",
              "category": "Kegiatan Warga",
              "date": "16 Desember 2026"
            }
          ]
        },
        "div#post": {
          "builder": "article",
          "isRoot": true,
          "content": [
            {
              "title": "Warga bergotong royong sejak pagi",
              "text": "Sejak pukul tujuh pagi, warga RT 04 sudah berkumpul di ujung gang membawa cangkul, sekop, dan karung. Kerja bakti kali ini menyasar saluran irigasi yang tersumbat sampah dan endapan lumpur sejak musim hujan lalu."
            },
            {
              "title": "Saluran tersumbat jadi penyebab utama",
              "text": "Menurut pengurus RT, genangan yang sering muncul di jalan kampung bukan karena hujan yang deras, melainkan aliran air yang tidak lancar. Lumpur, ranting, dan sampah rumah tangga menumpuk di tiga titik sehingga air meluap ke jalan."
            },
            {
              "title": "Kerja bakti dilanjutkan pekan depan",
              "text": "Pembersihan hari ini baru menyelesaikan dua dari tiga titik. Warga sepakat melanjutkan kerja bakti pekan depan, sambil mengingatkan tetangga agar tidak membuang sampah ke saluran air."
            }
          ]
        }
      }
    },
    {
      "id": "about",
      "route": "/tentang",
      "label": "Tentang",
      "content": {
        "div#menu": {
          "builder": "menu",
          "isRoot": true,
          "config": {
            "position": "top"
          },
          "content": {
            "brand": {
              "label": "wartakampung.id",
              "href": "/"
            },
            "navigations": [
              {
                "label": "Beranda",
                "href": "/"
              },
              {
                "label": "Blog",
                "href": "/blog"
              },
              {
                "label": "Artikel",
                "href": "/blog/:id"
              },
              {
                "label": "Tentang",
                "href": "/tentang"
              }
            ]
          }
        },
        "div#intro": {
          "builder": "section",
          "isRoot": true,
          "content": [
            {
              "title": "Tentang Warta Kampung",
              "text": "Warta Kampung adalah kanal berita lokal yang menulis tentang kehidupan sehari-hari di kampung: kegiatan warga, pengumuman desa, dan agenda yang perlu diketahui bersama. Redaksi kami kecil, terdiri dari warga yang tinggal di lingkungan ini."
            }
          ]
        },
        "div#story": {
          "builder": "article",
          "isRoot": true,
          "content": [
            {
              "title": "Berawal dari grup warga",
              "text": "Semua dimulai dari kebiasaan saling berbagi kabar di grup percakapan warga. Informasi penting sering tenggelam oleh obrolan lain, jadi kami mulai merapikannya dalam bentuk tulisan pendek yang mudah dibaca ulang."
            },
            {
              "title": "Cara kami bekerja",
              "text": "Setiap tulisan berangkat dari kejadian yang kami lihat atau dengar langsung, lalu dikonfirmasi ke pengurus RT/RW atau perangkat desa. Kalau ada informasi yang belum pasti, kami sebutkan dengan jelas agar warga tidak salah paham."
            },
            {
              "title": "Ditulis oleh warga",
              "text": "Redaksi dipimpin Siti Rahayu dan dibantu warga yang ingin menyumbang catatan atau foto kegiatan. Siapa pun di kampung boleh mengirim kabar, selama informasinya bisa diverifikasi."
            }
          ]
        }
      }
    }
  ],
  "data": [
    {
      "id": "content",
      "sheet": "content",
      "endpoint": "https://script.google.com/macros/s/AKfycbxGi4JdF-__HlzhwKT5-flI72fjnRb7Aeek-aAUlp8xfeLKfpJ21YSA_uDBABoZ4AwL/exec",
      "params": {
        "apiKey": "CMSmCch1aMbqXIg9HlmnOE6WQO1P_i4sntZx"
      }
    },
    {
      "id": "homepage",
      "sheet": "homepage",
      "endpoint": "https://script.google.com/macros/s/AKfycbxGi4JdF-__HlzhwKT5-flI72fjnRb7Aeek-aAUlp8xfeLKfpJ21YSA_uDBABoZ4AwL/exec",
      "params": {
        "apiKey": "CMSmCch1aMbqXIg9HlmnOE6WQO1P_i4sntZx"
      }
    }
  ],
  "wizard": {
    "answers": {
      "web-type": "news",
      "web-name": "wartakampung.id",
      "web-reason": "menyajikan informasi lokal kampung: kegiatan warga, pengumuman, dan agenda desa",
      "web-author": "Siti Rahayu",
      "contact-email": "redaksi@wartakampung.id",
      "contact-company": "Warta Kampung",
      "address-jalan": "jl. melati no.3",
      "address-propinsi": "12",
      "address-kota": "171",
      "address-kecamatan": "2037",
      "address-kelurahan": "27380",
      "address-kodepos": "16670",
      "confirmation": true,
      "detail-product": [
        {}
      ]
    },
    "generatedAt": "2026-12-18T00:43:50.627Z"
  }
};

function homepageRow(record, column) {
  if (!record || column === undefined || column === null) return "";
  const value = record[column];
  return value === undefined || value === null ? "" : value;
}

/** Same cache key HttpService._constructCacheKey() builds for a GET query. */
function homepageCacheKey(query) {
  const parts = Object.entries(query || {})
    .filter(([, value]) => value !== undefined && value !== null)
    .sort(([left], [right]) => left.localeCompare(right))
    .map(([key, value]) => key + "-" + String(value));
  return (parts.join("|") || "root") + "-get";
}

/**
 * Writes the build-time envelope into localStorage under the key HttpService asks
 * for. Must run BEFORE the HttpService instance is created: its constructor clears
 * the namespace when the expiry marker is missing or stale.
 */
function homepageSeed(seed) {
  if (!seed || !seed.prefix || !Array.isArray(seed.queries)) return;
  try {
    const ttl = (seed.ttlDays || 1) * 24 * 3600 * 1000;
    const now = Date.now();
    const marker = seed.prefix + ":expired-time";
    const known = Number(localStorage.getItem(marker) || 0);
    const fresh = known > now;
    if (!fresh) localStorage.setItem(marker, String(now + ttl));
    const expire = fresh ? known : now + ttl;
    seed.queries.forEach((entry) => {
      const key = seed.prefix + ":" + homepageCacheKey(entry.query);
      if (localStorage.getItem(key)) return;
      localStorage.setItem(key, JSON.stringify({ data: entry.envelope, expire }));
    });
  } catch (error) {
    console.warn("[homepage] seed skipped", error);
  }
}

/** The CMS sometimes echoes the header labels as data[0]; never treat that as a node. */
function homepageHeaderRow(row) {
  return String(homepageRow(row, "uid")) === "uid" || String(homepageRow(row, "component")) === "component";
}

function homepageAt(root, path) {
  let current = root;
  for (const segment of path || []) {
    if (current === null || current === undefined) return null;
    current = current[segment];
  }
  return current;
}

/** Patches the AST by uid: text → node.content, imageUrl → attrs.src, item → payload fields. */
function homepageApply(page, plan, rows) {
  const byUid = {};
  (rows || []).forEach((row) => {
    if (homepageHeaderRow(row)) return;
    const uid = String(homepageRow(row, "uid") || "").trim();
    if (uid) byUid[uid] = row;
  });
  (plan || []).forEach((entry) => {
    const row = byUid[entry.uid];
    if (!row) return;
    const target = homepageAt(page, entry.path);
    if (!target || typeof target !== "object") return;
    const text = String(homepageRow(row, "text"));
    const image = String(homepageRow(row, "imageUrl"));
    if (entry.kind === "item") {
      const fields = entry.fields || { name: "title", text: "description", image: "image" };
      const name = String(homepageRow(row, "name"));
      if (name !== "" && fields.name) target[fields.name] = name;
      if (text !== "" && fields.text) target[fields.text] = text;
      if (image !== "" && fields.image) target[fields.image] = image;
      return;
    }
    if (text !== "") target.content = text;
    if (image !== "") {
      target.attrs = target.attrs || {};
      target.attrs.src = image;
    }
  });
}

async function homepageHydrate(page, plan, http, query) {
  if (!http || !query || !Array.isArray(plan) || !plan.length) return;
  let payload;
  try {
    payload = await http.get(query);
  } catch (error) {
    console.warn("[homepage]", query.sheetName, error);
    return;
  }
  if (!payload || payload.success === false || !Array.isArray(payload.data)) return;
  // An empty sheet keeps the seed copy: an owner who cleared the sheet has
  // edited the site, it has not broken it.
  homepageApply(page, plan, payload.data);
}


const assets = {
  modules: {
  "@aio-ui/animations": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.4/animations.js"),
  "@aio-ui/article": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.4/article.js"),
  "@aio-ui/base": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.4/base.js"),
  "@aio-ui/carousel": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.4/carousel.js"),
  "@aio-ui/core": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.4/core.js"),
  "@aio-ui/http-service": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.4/http-service.js"),
  "@aio-ui/menu": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.4/menu.js"),
  "@aio-ui/router": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.4/router.js"),
  "@aio-ui/section": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.4/section.js"),
  "@aio-ui/theme": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.4/theme.js"),
  "@aio-ui/theme-default": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.4/theme-default.js")
  },
  // Stylesheets are linked in index.html; the registry reads the same specifiers
  // from the injected links, so this map stays empty on purpose.
  styles: {},
};

const registry = new ComponentRegistry(assets);
registry.register("article", () => ({ path: "@aio-ui/article" }));
registry.register("carousel", () => ({ path: "@aio-ui/carousel" }));
registry.register("menu", () => ({ path: "@aio-ui/menu" }));
registry.register("section", () => ({ path: "@aio-ui/section" }));
const HOMEPAGE_QUERY = {"sheetName":"homepage","limit":100,"apiKey":"CMSmCch1aMbqXIg9HlmnOE6WQO1P_i4sntZx"};
const HOMEPAGE_SEED = {"prefix":"aio:wartakampung-id:0.3.4:2026-12-18T00:43:50.627Z","ttlDays":1,"queries":[{"query":{"sheetName":"homepage","limit":100,"apiKey":"CMSmCch1aMbqXIg9HlmnOE6WQO1P_i4sntZx"},"envelope":{"success":true,"message":"Data retrieved successfully.","data":[{"uid":"h-001","component":"menu","name":"menu"},{"uid":"h-002","name":"hero","content":"h-002-c001, h-002-c002, h-002-c003, h-002-c004, h-002-c005"},{"uid":"h-002-c001","name":"eyebrow","text":"Kanal berita warga kampung"},{"uid":"h-002-c002","name":"title","text":"Kabar kampung, langsung dari warganya"},{"uid":"h-002-c003","name":"description","text":"wartakampung.id menyajikan kegiatan warga, pengumuman desa, dan agenda kampung supaya setiap informasi sampai ke tetangga, tanpa kabar yang simpang siur."},{"uid":"h-002-c004","name":"media"},{"uid":"h-002-c005","name":"actions","content":"h-002-c005-c001"},{"uid":"h-002-c005-c001","name":"action","text":"Baca berita terbaru"},{"uid":"h-003","name":"benefits","content":"h-003-c001, h-003-c002"},{"uid":"h-003-c001","name":"eyebrow","text":"Yang kamu dapat di sini"},{"uid":"h-003-c002","component":"carousel","name":"benefits","content":"h-003-c002-gc001, h-003-c002-gc002, h-003-c002-gc003, h-003-c002-gc004"},{"uid":"h-003-c002-gc001","component":"carousel","name":"Informasi dari sumber langsung","text":"Setiap kabar berangkat dari warga, pengurus RT/RW, atau perangkat desa yang terlibat langsung di lapangan."},{"uid":"h-003-c002-gc002","component":"carousel","name":"Agenda desa yang rapi","text":"Jadwal kerja bakti, posyandu, dan musyawarah warga tersusun jelas sehingga mudah dicek kapan saja."},{"uid":"h-003-c002-gc003","component":"carousel","name":"Pengumuman penting","text":"Perubahan jadwal layanan, informasi bantuan, dan pemberitahuan desa diumumkan lewat kanal ini."},{"uid":"h-003-c002-gc004","component":"carousel","name":"Bahasa yang sederhana","text":"Berita ditulis ringkas dan apa adanya, tanpa istilah rumit, agar semua warga bisa memahami."},{"uid":"h-004","name":"about","content":"h-004-c001, h-004-c002, h-004-c003"},{"uid":"h-004-c001","name":"title","text":"Kanal berita yang tumbuh dari kampung"},{"uid":"h-004-c002","name":"description","text":"Warta Kampung dikelola Siti Rahayu bersama warga yang rutin menulis dan mendokumentasikan kegiatan lingkungan. Kami percaya informasi desa paling akurat ketika datang dari orang yang terlibat langsung, bukan dari kabar yang berpindah dari mulut ke mulut."},{"uid":"h-004-c003","name":"media"},{"uid":"h-005","name":"cta","content":"h-005-c001, h-005-c002, h-005-c003"},{"uid":"h-005-c001","name":"title","text":"Ada kegiatan atau pengumuman yang perlu disampaikan?"},{"uid":"h-005-c002","name":"description","text":"Kirim catatan, foto, atau usulan liputan ke redaksi. Kami bantu merapikan informasinya agar mudah dibaca warga lain."},{"uid":"h-005-c003","name":"actions","content":"h-005-c003-c001"},{"uid":"h-005-c003-c001","name":"action","text":"Kirim ke redaksi"}],"fields":[{"title":"uid","type":"text"},{"title":"component","type":"text"},{"title":"name","type":"text"},{"title":"text","type":"textarea"},{"title":"imageUrl","type":"url"},{"title":"content","type":"textarea"},{"title":"timestamp","type":"text"}],"meta":{"totalItems":24,"itemsPerPage":100,"currentPage":1,"totalPages":1,"links":{}}}}]};
homepageSeed(HOMEPAGE_SEED);
const CACHE_PREFIX = "aio:wartakampung-id:0.3.4:2026-12-18T00:43:50.627Z";
const httpService = new HttpService({ url: PRESET.data[0].endpoint, cacheEnabled: true, cachePrefix: CACHE_PREFIX, cacheTtlDays: 1, delay: 0 });

const pages = Object.fromEntries(PRESET.pages.map((page) => [page.id, page.content]));

/**
 * The home page AST is already straight data in PRESET. The cache is seeded
 * first, so the read is a hit until TTL; a slow or failed source keeps the seed
 * copy embedded in the AST. Rows patch nodes by uid (no marker attributes).
 */
const HOMEPAGE_PAGE_ID = "home";
const homepagePlan = [
  {
    "uid": "h-001",
    "path": [
      "div#menu"
    ],
    "kind": "node"
  },
  {
    "uid": "h-002",
    "path": [
      "section#hero"
    ],
    "kind": "node"
  },
  {
    "uid": "h-002-c001",
    "path": [
      "section#hero",
      "content",
      "p.eyebrow"
    ],
    "kind": "node"
  },
  {
    "uid": "h-002-c002",
    "path": [
      "section#hero",
      "content",
      "h1.title"
    ],
    "kind": "node"
  },
  {
    "uid": "h-002-c003",
    "path": [
      "section#hero",
      "content",
      "p.description"
    ],
    "kind": "node"
  },
  {
    "uid": "h-002-c004",
    "path": [
      "section#hero",
      "content",
      "img.media"
    ],
    "kind": "node"
  },
  {
    "uid": "h-002-c005",
    "path": [
      "section#hero",
      "content",
      "div.actions"
    ],
    "kind": "node"
  },
  {
    "uid": "h-002-c005-c001",
    "path": [
      "section#hero",
      "content",
      "div.actions",
      "content",
      "a.action"
    ],
    "kind": "node"
  },
  {
    "uid": "h-003",
    "path": [
      "section#benefits"
    ],
    "kind": "node"
  },
  {
    "uid": "h-003-c001",
    "path": [
      "section#benefits",
      "content",
      "p.eyebrow"
    ],
    "kind": "node"
  },
  {
    "uid": "h-003-c002",
    "path": [
      "section#benefits",
      "content",
      "div#benefits"
    ],
    "kind": "node"
  },
  {
    "uid": "h-003-c002-gc001",
    "path": [
      "section#benefits",
      "content",
      "div#benefits",
      "content",
      0
    ],
    "kind": "item",
    "fields": {
      "name": "title",
      "text": "desc",
      "image": "image"
    }
  },
  {
    "uid": "h-003-c002-gc002",
    "path": [
      "section#benefits",
      "content",
      "div#benefits",
      "content",
      1
    ],
    "kind": "item",
    "fields": {
      "name": "title",
      "text": "desc",
      "image": "image"
    }
  },
  {
    "uid": "h-003-c002-gc003",
    "path": [
      "section#benefits",
      "content",
      "div#benefits",
      "content",
      2
    ],
    "kind": "item",
    "fields": {
      "name": "title",
      "text": "desc",
      "image": "image"
    }
  },
  {
    "uid": "h-003-c002-gc004",
    "path": [
      "section#benefits",
      "content",
      "div#benefits",
      "content",
      3
    ],
    "kind": "item",
    "fields": {
      "name": "title",
      "text": "desc",
      "image": "image"
    }
  },
  {
    "uid": "h-004",
    "path": [
      "section#about"
    ],
    "kind": "node"
  },
  {
    "uid": "h-004-c001",
    "path": [
      "section#about",
      "content",
      "h2.title"
    ],
    "kind": "node"
  },
  {
    "uid": "h-004-c002",
    "path": [
      "section#about",
      "content",
      "p.description"
    ],
    "kind": "node"
  },
  {
    "uid": "h-004-c003",
    "path": [
      "section#about",
      "content",
      "img.media"
    ],
    "kind": "node"
  },
  {
    "uid": "h-005",
    "path": [
      "section#cta"
    ],
    "kind": "node"
  },
  {
    "uid": "h-005-c001",
    "path": [
      "section#cta",
      "content",
      "h2.title"
    ],
    "kind": "node"
  },
  {
    "uid": "h-005-c002",
    "path": [
      "section#cta",
      "content",
      "p.description"
    ],
    "kind": "node"
  },
  {
    "uid": "h-005-c003",
    "path": [
      "section#cta",
      "content",
      "div.actions"
    ],
    "kind": "node"
  },
  {
    "uid": "h-005-c003-c001",
    "path": [
      "section#cta",
      "content",
      "div.actions",
      "content",
      "a.action"
    ],
    "kind": "node"
  }
];
const homepageReady = homepageHydrate(pages[HOMEPAGE_PAGE_ID], homepagePlan, httpService, HOMEPAGE_QUERY);


/**
 * One page definition per route. A node's "builder" names the component the node IS —
 * it is not a dependency list, and a component mounted from an onCreated hook is
 * invisible to a content walk, so each page declares what it needs in "requires".
 * The page tree itself stays in source.pages; the definition owns the route contract.
 */
const pageDefinitions = [
  {
    "route": "home",
    "requires": [
      "carousel",
      "menu"
    ]
  },
  {
    "route": "posts",
    "requires": [
      "article",
      "menu",
      "section"
    ]
  },
  {
    "route": "post",
    "requires": [
      "article",
      "menu",
      "section"
    ]
  },
  {
    "route": "about",
    "requires": [
      "article",
      "menu",
      "section"
    ]
  }
];

/**
 * A node carrying a builder name is either the component itself or a host box.
 *
 * Default: the component OWNS the element. The renderer builds the root for
 * isRoot: true and moves the key's id/classes/attrs onto it, so a generated page
 * carries no empty wrapper div per block. This is the same shape AioApp emits for
 * a page block.
 *
 * isRoot: false asks for a host: the renderer creates the key's element and the
 * bridge below mounts the component inside it. An onCreated hook also keeps the
 * host, because the hook was handed that element and owns its mount.
 */
function mount(owner) {
  if (Array.isArray(owner)) { owner.forEach(mount); return; }
  if (!owner || typeof owner !== "object") return;
  if (typeof owner.builder === "string") {
    if (owner.isRoot !== false && typeof owner.onCreated !== "function") {
      owner.isRoot = true;
      mount(owner.content);
      return;
    }
    const name = owner.builder;
    const host = owner.onCreated;
    owner.onCreated = (el, render, build) => {
      if (typeof host === "function") host(el, render, build);
      const child = build(name, owner);
      if (child && child !== el && !el.contains(child)) el.appendChild(child);
    };
    return;
  }
  for (const value of Object.values(owner)) mount(value);
}
PRESET.pages.forEach((page) => mount(page.content));

const app = new AioApp({
  container: document.querySelector("#app"),
  defaultRoute: PRESET.pages[0]?.id,
  theme: PRESET.theme,
  source: { pages },
});

pageDefinitions.forEach((definition) => app.registerPage(definition));

app
  .registerModule(registry)
  .registerModule(HashRouter)
  .registerModule(DOMRenderer)
  .registerModule(httpService)
  .registerModule(AnimationsService);

/**
 * One preload pass before the first paint.
 *
 * The registry skips a component that is already loading, so two routes rendering
 * close together can build the second route before the first preload resolves — a
 * form then arrives with no modules. The preset already names every word a page
 * needs, so load that closed set once, in one call, before any route renders.
 */
const requiredComponents = [...new Set(pageDefinitions.flatMap((definition) => definition.requires))];
await registry.load(requiredComponents);
await homepageReady;

document.addEventListener("click", (event) => {
  const target = event.target;
  const anchor = target instanceof Element ? target.closest("a[href]") : null;
  if (!anchor) return;
  const href = anchor.getAttribute("href");
  if (!href || !href.startsWith("/") || href.startsWith("//")) return;
  event.preventDefault();
  location.hash = href;
});

await app.render();
