function normalize(text) {
  return text
    .toLowerCase()
    .replace(/\s+/g, "")
    .replace(/[آأ]/g, "ا")
    .replace(/ی/g, "ي")
    .replace(/ک/g, "ك")
}

function detectDeviceAndProblem(sentence, guides) {
  const n = normalize(sentence)

  for (const deviceKey in guides.devices) {
    const device = guides.devices[deviceKey]

    if (device.aliases.some(a => n.includes(normalize(a)))) {
      for (const problemKey in device.problems) {
        const problem = device.problems[problemKey]

        if (problem.aliases.some(a => n.includes(normalize(a)))) {
          return {
            device: device.title,
            text: problem.fa
          }
        }
      }

      return {
        device: device.title,
        text: "مشکل دستگاه مشخص نشد. لطفاً دقیق‌تر توضیح بده (مثلاً: زود خالی میشه، روشن نمیشه، داغ میکنه)."
      }
    }
  }

  return {
    device: null,
    text: "دستگاه شناخته نشد. لطفاً نام دستگاه رو واضح بنویس (مثلاً: آیفون، لپ‌تاپ دل، سامسونگ)."
  }
}

const guides = {
  devices: {
    iphone: {
      title: "آیفون",
      aliases: ["iphone","iphon","ipone","ios","apple","آیفون","ايفون"],
      problems: {
        battery: {
          aliases: ["battery","batery","باتری","شارژ","زودخالی"],
          fa: `🔋 باتری آیفون زود خالی میشه؟

ببین، این مشکل خیلی رایجه و معمولاً یکی از ایناس:
- سلامت باتری پایین اومده
- برنامه‌ها تو بک‌گراند دارن می‌خورنش
- گوشی بیش از حد داغ می‌کنه

کارهایی که خودت می‌تونی بکنی:
1. Settings > Battery Health رو چک کن
2. Brightness و Location رو کم کن
3. Background App Refresh رو خاموش کن

اگه Battery Health زیر 80٪ باشه، دیگه تعویض باتری بهترین کاره.`
        },
        heat: {
          aliases: ["داغ","heat","hot"],
          fa: `🔥 آیفون داغ می‌کنه؟

داغ شدن طبیعی نیست اگه:
- بدون استفاده داغ میشه
- موقع شارژ خیلی داغ میشه

دلایل معمول:
- باتری ضعیف
- شارژر تقلبی
- برنامه خراب

اول شارژر رو عوض کن. اگه حل نشد، باتری باید بررسی بشه.`
        }
      }
    },

    dell: {
      title: "لپ‌تاپ Dell",
      aliases: ["dell","دل","delll","لپتاپدل"],
      problems: {
        power: {
          aliases: ["روشن","پاور","power","استارت"],
          fa: `🔌 لپ‌تاپ دل روشن نمیشه؟

اول اینارو چک کن:
1. شارژر سالمه؟
2. باتری رو جدا کن (اگه میشه)
3. دکمه پاور رو 30 ثانیه نگه دار

اگه هیچ چراغی روشن نشد، احتمال خرابی مادربورده.`
        },
        screen: {
          aliases: ["صفحه","تصویر","lcd","screen"],
          fa: `🖥️ صفحه لپ‌تاپ دل سیاهه؟

اگه صدا میاد ولی تصویر نیست:
- احتمال خرابی LCD
- یا کابل فلت شل شده

با مانیتور خارجی تست کن.`
        }
      }
    },

    asus: {
      title: "لپ‌تاپ Asus",
      aliases: ["asus","ایسوس","asuss","لپتاپایسوس"],
      problems: {
        boot: {
          aliases: ["بالا","boot","ویندوز","لوگو"],
          fa: `💻 ایسوس روی لوگو گیر می‌کنه؟

معمولاً دلیلش:
- ویندوز خراب
- هارد مشکل‌دار
- آپدیت نصفه

اول وارد BIOS شو. اگه هارد شناخته نشد، مشکل سخت‌افزاریه.`
        },
        fan: {
          aliases: ["فن","صدا","fan","داغ"],
          fa: `🌡️ فن ایسوس صدا میده؟

یعنی:
- گرد و خاک رفته توش
- خمیر سیلیکون خشک شده

تمیزکاری + تعویض خمیر معمولاً حلش می‌کنه.`
        }
      }
    },

    samsung: {
      title: "سامسونگ",
      aliases: ["samsung","سامسونگ","galaxy","گلکسی"],
      problems: {
        battery: {
          aliases: ["باتری","battery","زودخالی"],
          fa: `🔋 باتری گوشی سامسونگ زود خالی میشه؟

دلایل رایج:
- باتری ضعیف
- مصرف زیاد دیتا
- صفحه همیشه روشن

اگه گوشی بیشتر از 2 سالشه، تعویض باتری کاملاً طبیعیه.`
        },
        charge: {
          aliases: ["شارژ","charge","وصل"],
          fa: `⚡ سامسونگ شارژ نمی‌گیره؟

اول:
1. کابل رو عوض کن
2. پورت شارژ رو تمیز کن
3. با شارژر اصلی تست کن

اگه باز نشد، سوکت شارژ باید تعمیر بشه.`
        }
      }
    }
  }
}

module.exports = {
  normalize,
  guides,
  detectDeviceAndProblem
}
