import { memo, useEffect, useMemo, useState } from "react";
import { useI18n } from "../i18n/I18nContext";
import { getFeaturedDishAlt } from "../i18n/featuredDishAlts";
import { preloadResponsiveImage } from "../utils/imagePreloader";
import { DishLightbox } from "./DishLightbox";
import { MaskedTextReveal, ParallaxFrame, useRevealInView } from "./Motion";
import { SafeImage } from "./SafeImage";

interface CinematicDish {
  id: string;
  image: string;
  mobileImage: string;
  lqip: string;
  width: number;
  height: number;
  aspectClass: string;
  sizeClass: string;
  sizes: string;
  objectPositionClass?: string;
  parallaxStrength?: number;
}

/**
 * 12 authentic Eng Seng Restaurant (永成餐室) dish photos converted from raw PNG (~34 MB)
 * to crisp responsive WebP (1440px desktop / 860px mobile) with inline blur LQIP previews.
 * Each card matches its photo's exact natural aspect ratio for zero cropping and zero CLS.
 */
const CINEMATIC_DISHES: CinematicDish[] = [
  {
    id: "eng-seng-01",
    image: "/assets/optimized/eng-seng-featured/eng-seng-01.webp",
    mobileImage: "/assets/optimized/eng-seng-featured/eng-seng-01-sm.webp",
    lqip: "data:image/webp;base64,UklGRuYAAABXRUJQVlA4INoAAAAwBgCdASoUABAAPu1iqU2ppaOiMAgBMB2JbACdMoMYPYEbAt//o/8lNRoIQDV8GOHxyRixwCj2R8IAAN/S2ECaeocj/lDrjVQRTd+gSEWPBZI6p3GinzxACuIBX/kLN+tbwAa7ggb6/US5p8DlvXLSEVLS5j2frk5jFRKD1+4hFrHse6HfF9GsfLjk30WDedKFN14eqNfV38V++Dqcj59F/1IVx4BTRwF7lXSxMhYdn/rfctzf3dGNqSrozsz2prId0s5CYWmon97PWRkgGZxWq8h0sfKZ90cAAA==",
    width: 1394,
    height: 1128,
    aspectClass: "aspect-[1394/1128]",
    sizeClass: "w-full max-w-[920px]",
    sizes: "(max-width: 767px) 95vw, 920px",
    parallaxStrength: 10,
  },
  {
    id: "eng-seng-02",
    image: "/assets/optimized/eng-seng-featured/eng-seng-02.webp",
    mobileImage: "/assets/optimized/eng-seng-featured/eng-seng-02-sm.webp",
    lqip: "data:image/webp;base64,UklGRsgAAABXRUJQVlA4ILwAAABwBACdASoUAA0APu1iqU2ppaOiMAgBMB2JbACdMoKNVbVQEBRhQ0ygD8NYYAD5EVhKZn2TbfsXym9hsINnj2IvPeJATe61rwPn9y9zgrjGZVghvbgTo/cj4pZHi1Y3yrh12vR6QS4Qv3+BMt7n5PzKhrILtGBhuf+TA6egY5ijbXOXmBn+/g+d2zq9dPrdbRUsRQ1K0L6YJPeVH0z3ZrEqvywfKheY30M/oIrI6jGzwbUjiLuXTvMDqAAAAA==",
    width: 1440,
    height: 960,
    aspectClass: "aspect-[3/2]",
    sizeClass: "w-full max-w-[940px]",
    sizes: "(max-width: 767px) 95vw, 940px",
    parallaxStrength: 12,
  },
  {
    id: "eng-seng-03",
    image: "/assets/optimized/eng-seng-featured/eng-seng-03.webp",
    mobileImage: "/assets/optimized/eng-seng-featured/eng-seng-03-sm.webp",
    lqip: "data:image/webp;base64,UklGRsgAAABXRUJQVlA4ILwAAAAwBQCdASoUABAAPu1iqU2ppaOiMAgBMB2JbACdMoRwL8B8AIszHKiIIPuj1kSbHWnTAAD+B32hos3dxDJ3grfXPAXGgZYwpYYJS3AtE6zNWXoCMGQvErT5glMIHMVdOGdJ0jCv0jGn7lPB+vZvT5/tDbHRjigFqOAqv3xhS2xAOtHhPPH3lgsGNQZgWYNIBxojLpHRLZ4606uI3ofU0UcXu4n6pk0rp4XcMnNYjI4m5Id7b8TPtIRhQAAAAA==",
    width: 1399,
    height: 1124,
    aspectClass: "aspect-[1399/1124]",
    sizeClass: "w-full max-w-[920px]",
    sizes: "(max-width: 767px) 95vw, 920px",
    parallaxStrength: 10,
  },
  {
    id: "eng-seng-04",
    image: "/assets/optimized/eng-seng-featured/eng-seng-04.webp",
    mobileImage: "/assets/optimized/eng-seng-featured/eng-seng-04-sm.webp",
    lqip: "data:image/webp;base64,UklGRuAAAABXRUJQVlA4INQAAACQBQCdASoQABQAPu1iqU2ppaOiMAgBMB2JbACdMoRwIsCu/xRXvJZEUCuBkka/BcvG+fVE0AD5YEikYe+oR2sTaMcYb/z1UqZ9zHt2akGbeExZ8lsJ6gjY0+gEFZLIogCxew1tPYL/TwleyVl4AxMSAjEeprsDBpN4FTtSI919ec7mto0ElhLPP/O/MgEyOi5vDKCHq+iiTMoHNVOf7IPZeEi01XQ/Czxw0Mm3vQWxcFbADdnYjm79+unPmlVeE3pnb+mYg+sfan76t5D6v7vICpAAAA==",
    width: 1123,
    height: 1401,
    aspectClass: "aspect-[1123/1401]",
    sizeClass: "w-full max-w-[680px]",
    sizes: "(max-width: 767px) 95vw, 680px",
    parallaxStrength: 10,
  },
  {
    id: "eng-seng-05",
    image: "/assets/optimized/eng-seng-featured/eng-seng-05.webp",
    mobileImage: "/assets/optimized/eng-seng-featured/eng-seng-05-sm.webp",
    lqip: "data:image/webp;base64,UklGRsYAAABXRUJQVlA4ILoAAADQBACdASoUAAsAPu1iqU2ppaOiMAgBMB2JbACdMoMYLI6Ke0VySPVAl8IX3jaSoAD+34dy4rJTV3xH/VpWjpQS2a8jK2hAo+nKBomHpxAC6ecWOudiGG+vel84njZvqbCUe1jOIM3wwCn2HQPGFi73qsFMo2XzTgKRMqBvhKsPrfyqx5PxycfR8X5Fj0tjw93ZuQyytUXpz4SaPwEGGFWhe01+7/wRW/4tkD9/5UU1w0uoty5jSOFkAAA=",
    width: 1440,
    height: 823,
    aspectClass: "aspect-[1440/823]",
    sizeClass: "w-full max-w-[960px]",
    sizes: "(max-width: 767px) 95vw, 960px",
    parallaxStrength: 12,
  },
  {
    id: "eng-seng-06",
    image: "/assets/optimized/eng-seng-featured/eng-seng-06.webp",
    mobileImage: "/assets/optimized/eng-seng-featured/eng-seng-06-sm.webp",
    lqip: "data:image/webp;base64,UklGRtoAAABXRUJQVlA4IM4AAAAwBgCdASoUAA8APu1iqU2ppaOiMAgBMB2JbACdMoRwN6BTAXYDxM8krI8D3dIvUx0Bvb5zjr44qamQAP7oZoDuY/QF17HWDjp9yMEauMOsaGA/CuQoECbIi6/0iOFVNlTVwx8aBW8a4YVVF8K7hi7fxhn2i2QUfZ3+k0vq5+aZgGjKRWKITvl9u4D2zZgccOdElkHSSOWBMhsPAzgbyNQMspOPclyDuXDpnHbPls/bEo4D5Levk42vB899uE89wVxlVyFpJL7TnOMJcYcQAA==",
    width: 1425,
    height: 1104,
    aspectClass: "aspect-[1425/1104]",
    sizeClass: "w-full max-w-[920px]",
    sizes: "(max-width: 767px) 95vw, 920px",
    parallaxStrength: 10,
  },
  {
    id: "eng-seng-07",
    image: "/assets/optimized/eng-seng-featured/eng-seng-07.webp",
    mobileImage: "/assets/optimized/eng-seng-featured/eng-seng-07-sm.webp",
    lqip: "data:image/webp;base64,UklGRtQAAABXRUJQVlA4IMgAAABwBQCdASoUAA8APu1iqU2ppaOiMAgBMB2JbACdMoR3IsCqVbjmsmN8ACCHvf5wAhseNCAAAP6YqgLDHKP+JFO20E/m/bEpyKJuhiypCWkoggGkWlbv27EBiMz/lZ5vUVINniSG/NH+l64oHw6fd52o8C7tfOXTnOhfzdLWeWmIUb6Fs/2omzSpqQ6xMHeqIkPuhYyQyKQECXfJAEes5vA3l7+J1clT9IaoQDKFZsonvg7a87I/rUH57870Ryu7mo47EKKR8JAAAA==",
    width: 1440,
    height: 1080,
    aspectClass: "aspect-[4/3]",
    sizeClass: "w-full max-w-[920px]",
    sizes: "(max-width: 767px) 95vw, 920px",
    parallaxStrength: 10,
  },
  {
    id: "eng-seng-08",
    image: "/assets/optimized/eng-seng-featured/eng-seng-08.webp",
    mobileImage: "/assets/optimized/eng-seng-featured/eng-seng-08-sm.webp",
    lqip: "data:image/webp;base64,UklGRrgAAABXRUJQVlA4IKwAAADwBACdASoUAAsAPu1iqU2ppaOiMAgBMB2JbACdMoR3N6SEJWLdePDL3sepYUPmAAAA/psCrdnJo5JXBIDmtXRg0C+59WWsQV8745TCZvKzdnflH7RNochYNDQcojB2qP1ZOntaQ10CddqNxLHOPETUpa3KLjnLCeI/5nuQerw817kvb/7Dxp7vqgvR03OuHkyut7Xb6JnojdjmD05Wcrd/dm3fmPD/KFEQgAAA",
    width: 1440,
    height: 813,
    aspectClass: "aspect-[1440/813]",
    sizeClass: "w-full max-w-[960px]",
    sizes: "(max-width: 767px) 95vw, 960px",
    parallaxStrength: 12,
  },
  {
    id: "eng-seng-09",
    image: "/assets/optimized/eng-seng-featured/eng-seng-09.webp",
    mobileImage: "/assets/optimized/eng-seng-featured/eng-seng-09-sm.webp",
    lqip: "data:image/webp;base64,UklGRrYAAABXRUJQVlA4IKoAAAAwBACdASoUAA4APu1iqU2ppaOiMAgBMB2JbACdH8GJti1+jI8oU9LBAAAA/rgBVf4uf0eWxjp60ehAIEcfUZnUkNnGs4hAv5R1c3JSlEiq1nILrM1NIqWPh1THG5L+ZjokbK7/ljtQT2bOY3k4Ez77pn3dSF25YjXCxIx4Nv9oqaXcel7ULG2mXdF2Mq2xGls937nzjsMlYAYClMp/Od9+wHT3WkgLNFoAAA==",
    width: 1440,
    height: 980,
    aspectClass: "aspect-[1440/980]",
    sizeClass: "w-full max-w-[940px]",
    sizes: "(max-width: 767px) 95vw, 940px",
    parallaxStrength: 10,
  },
  {
    id: "eng-seng-10",
    image: "/assets/optimized/eng-seng-featured/eng-seng-10.webp",
    mobileImage: "/assets/optimized/eng-seng-featured/eng-seng-10-sm.webp",
    lqip: "data:image/webp;base64,UklGRvwAAABXRUJQVlA4IPAAAAAQBgCdASoUABIAPu1ur1IppiQiqAgBMB2JbACdMoR1wGqjlDj+m0nxMBVT5YinNmvGUFWMHCwkzgAA/Nj7i1YHzbDrUC6PFYhm10783pFB0io9pcOfk5y6CGSK5O0mtQTLQUAdNVaANokzkGHhFjvlpkrx7lC3Ddm5N3t9/tJBNIxLgG4fj07Epl9L0ZJoqkbov9CD2jh2VsCdnXUBpXs9EL6k+V31X5HqNtc/ifHG5A+grXuAmWRUOcrTh4B/4/Q1Me339QjwpJoOAyOuQ8VqCa/BJlDXLj+CTJyorrciuxwNow6rJneskMAajIK7wAA=",
    width: 1324,
    height: 1188,
    aspectClass: "aspect-[1324/1188]",
    sizeClass: "w-full max-w-[880px]",
    sizes: "(max-width: 767px) 95vw, 880px",
    parallaxStrength: 10,
  },
  {
    id: "eng-seng-11",
    image: "/assets/optimized/eng-seng-featured/eng-seng-11.webp",
    mobileImage: "/assets/optimized/eng-seng-featured/eng-seng-11-sm.webp",
    lqip: "data:image/webp;base64,UklGRsQAAABXRUJQVlA4ILgAAAAwBQCdASoUAAsAPu1iqU2ppaOiMAgBMB2JbACdMoHgAmlwiIxJSxiOwDBROBDLOxg8AAD+3xJbh0zQ83nM5id8N7UylwxtbZUZXJofMQdY0gS6eYD1REdz4j5Y6XNqmqhiW2sqgmQqYOjLfaaO/QiZmDUFR/vCykPElH+7sMsNmRRqLXd8Xf4PtezbCn/NuNrZzImLbwUwvt4U9j/dTBVuU57p6gYLbDG9T8SKd0byzspTBhT8DAAA",
    width: 1440,
    height: 813,
    aspectClass: "aspect-[1440/813]",
    sizeClass: "w-full max-w-[960px]",
    sizes: "(max-width: 767px) 95vw, 960px",
    parallaxStrength: 12,
  },
  {
    id: "eng-seng-12",
    image: "/assets/optimized/eng-seng-featured/eng-seng-12.webp",
    mobileImage: "/assets/optimized/eng-seng-featured/eng-seng-12-sm.webp",
    lqip: "data:image/webp;base64,UklGRqoAAABXRUJQVlA4IJ4AAABQBACdASoUAAsAPu1iqU2ppaOiMAgBMB2JbACdMoRwAdA0YflY47Xx5zgAAOHfQKcQ1NGElb5Xjs4Rs+Yja5GCMYKv/LnEoAgmkDGpYhUSmWYXqEn+M/4rWMqffJkpe450fevIElrShZRpmvcbp5ffAheHlyG+yEb5tucds55UxP91WWZVUIQurLiL11kZcu86rDFZ+G4q3ASyRgAAAA==",
    width: 1440,
    height: 802,
    aspectClass: "aspect-[1440/802]",
    sizeClass: "w-full max-w-[960px]",
    sizes: "(max-width: 767px) 95vw, 960px",
    parallaxStrength: 12,
  },
  {
    id: "eng-seng-13",
    image: "/assets/optimized/eng-seng-featured/eng-seng-13.webp",
    mobileImage: "/assets/optimized/eng-seng-featured/eng-seng-13-sm.webp",
    lqip: "data:image/webp;base64,UklGRrQAAABXRUJQVlA4IKgAAACwBACdASoUAA0APu1iqU2ppaOiMAgBMB2JbACdMoR4T5WytUWxsgtw86DpHR/gAPjj6Rs+obI5bh1lnWND6TsCkQQRNhB+scXqlEEAG1Lir+wyLMo6qT14VOpnKtDQ0BmKDok7/3slgm3+rGKP8f11BXND/NHN9RpCfi0N8UUBYtPn2pbzpdurkMA/NqSbLWHJTovbhwWHHRVFCmspqb5XNbksuOFAAAA=",
    width: 1440,
    height: 960,
    aspectClass: "aspect-[3/2]",
    sizeClass: "w-full max-w-[940px]",
    sizes: "(max-width: 767px) 95vw, 940px",
    parallaxStrength: 12,
  },
  {
    id: "eng-seng-14",
    image: "/assets/optimized/eng-seng-featured/eng-seng-14.webp",
    mobileImage: "/assets/optimized/eng-seng-featured/eng-seng-14-sm.webp",
    lqip: "data:image/webp;base64,UklGRhIBAABXRUJQVlA4IAYBAABQBgCdASoUABQAPu1srlIppaQiqAgBMB2JbACdMoR1ZxhhdWPQRX4Vvy7hcLxKFsKkYy/tco5mvwzkwADiBYLbJewV+J9APe3IH1e7ENZ8hH2o3oLFcIN8jneqsZAn5mxJ+wk4tfuw52zS1JsZ9NTA2zM1RgH70YDeb94mtHvZnwEHIQQqLguB85J72nzH9p5HOTeN34k7SDv9qEITmqtn8zB2oY1gp5D6LFheru8SF0TUjXfPAYNCM5yM2A9j3nas7/Ju5ROAOoi3mw9sfwxLyxs/fGbG1R7tQIn1EKu4VKCRUJUqzGj+eGBWnECA9uXhmY0CKwUUUDT6cmzoCxiDQqhs9DAA",
    width: 1254,
    height: 1254,
    aspectClass: "aspect-square",
    sizeClass: "w-full max-w-[820px]",
    sizes: "(max-width: 767px) 95vw, 820px",
    parallaxStrength: 10,
  },
  {
    id: "eng-seng-15",
    image: "/assets/optimized/eng-seng-featured/eng-seng-15.webp",
    mobileImage: "/assets/optimized/eng-seng-featured/eng-seng-15-sm.webp",
    lqip: "data:image/webp;base64,UklGRrYAAABXRUJQVlA4IKoAAADQBACdASoUAA0APu1iqU2ppaOiMAgBMB2JbACdMoRwGQA5/8WtAwDlqiaXZUdpAAD5JFArtL2xoLOaoSyWCKV3Kk54+fBn9qmdtlmwMzxV8OCu8wOvkPUOqgcP6aagqbRHKBH4hDMA2Bz3nePr7EJeWvmpmCcj1QyqBYnj2Y3qoaFSI8Wsm5m2bhtYcaxte9/YWdsvvPr8pYv7j2N0Xait1iSTZO8QwpT4AA==",
    width: 1440,
    height: 960,
    aspectClass: "aspect-[3/2]",
    sizeClass: "w-full max-w-[940px]",
    sizes: "(max-width: 767px) 95vw, 940px",
    parallaxStrength: 12,
  },
  {
    id: "eng-seng-16",
    image: "/assets/optimized/eng-seng-featured/eng-seng-16.webp",
    mobileImage: "/assets/optimized/eng-seng-featured/eng-seng-16-sm.webp",
    lqip: "data:image/webp;base64,UklGRrAAAABXRUJQVlA4IKQAAACQBACdASoUAA0APu1iqU2ppaOiMAgBMB2JbACdMoGv/l2ANT8Q9vifuePRIAgA/gPyvGVH0nLrYEmIfIjzQTBBd8uIf1NTdg0eLgAANc6RPIFW7fuLhDXSk12ynZzNd3zLGAMmkpGkJPo9zuJmhDgJyzVwE3/CVgn9A6QJiHyxUfJ6+dKNk6UTld9yY4vgjlGwKlzQImvTwaI2KJyqeTLkPyAAAA==",
    width: 1440,
    height: 960,
    aspectClass: "aspect-[3/2]",
    sizeClass: "w-full max-w-[940px]",
    sizes: "(max-width: 767px) 95vw, 940px",
    parallaxStrength: 12,
  },
  {
    id: "eng-seng-17",
    image: "/assets/optimized/eng-seng-featured/eng-seng-17.webp",
    mobileImage: "/assets/optimized/eng-seng-featured/eng-seng-17-sm.webp",
    lqip: "data:image/webp;base64,UklGRi4BAABXRUJQVlA4ICIBAADwBgCdASoUABQAPu1ur1KppiQiqAgBMB2JbACdMuN7WIHzKC2GmAEeB7byN2RL6NFcbci9DT3tHxM9bMEWBslAAPffZ9Fpvogbl0ACWp26MK0fq60xu5QCln9170UwM+mzAK3i9PBBecsCz2bAvbT6E9hWwO8rnA0pTwt6qeuNyLWCPgKn+72GXcib70uO9o16t94z4JFP+gNRS1iscy1pk4BYuHlHWwXNXU+Do79ujizL+7BtJMPmHfzWCtfbuelZwpfYwQeSZEBMrgYbJhkLKjdzVp+nSIbFUmNaQZgkJpyraL1q9PLGU5G3E2msFWmaZZTwLfJGo9PFIGFhZb5mYvLZXLwIc20QuSTJSDIYIB//IAccQJOV4dO/hAd2Pc3AAA==",
    width: 1254,
    height: 1254,
    aspectClass: "aspect-square",
    sizeClass: "w-full max-w-[820px]",
    sizes: "(max-width: 767px) 95vw, 820px",
    parallaxStrength: 10,
  },
  {
    id: "eng-seng-18",
    image: "/assets/optimized/eng-seng-featured/eng-seng-18.webp",
    mobileImage: "/assets/optimized/eng-seng-featured/eng-seng-18-sm.webp",
    lqip: "data:image/webp;base64,UklGRsoAAABXRUJQVlA4IL4AAADwBACdASoUAA0APu1iqU2ppaOiMAgBMB2JbACdMoR4MQg/QDp5ha9aIInaQwh8DQAA/gB6EF5Kfi07UUxmDzIVw1ddRi81uptSd+Yw67pcojuj5OyqDP85g4FP+/DsofFxTrh+yVBg6vuwE2eYLMWXP6iOIgXtsgI2O+nNbPjqmIjnKHfYmQVkjK7PduTYRg5xTvqH/V6jobxFhjnezMfvpobQRmg17t5CeVaq5SelsoT11ZgH9BpnwAoUAAAA",
    width: 1440,
    height: 960,
    aspectClass: "aspect-[3/2]",
    sizeClass: "w-full max-w-[940px]",
    sizes: "(max-width: 767px) 95vw, 940px",
    parallaxStrength: 12,
  },
  {
    id: "eng-seng-19",
    image: "/assets/optimized/eng-seng-featured/eng-seng-19.webp",
    mobileImage: "/assets/optimized/eng-seng-featured/eng-seng-19-sm.webp",
    lqip: "data:image/webp;base64,UklGRq4AAABXRUJQVlA4IKIAAADQAwCdASoUAA0APu1iqU2ppaOiMAgBMB2JbACdAYuQ1f7EPzo8vgQA4nk7XriCs7Sam3hCufDLNSKciY0WXbDMq05E9VdJ9JFtiZAScBxTNVdsIhhVu4vVmRL1WwQhNd2ISwrM0yX5wghpNmG29btE4pnxYarc7bQH8t5eh8NIVgI++nUpdbZIRHnQDFyLDdYDfAT2JNtXuHV69+tpNa1FwAA=",
    width: 1440,
    height: 960,
    aspectClass: "aspect-[3/2]",
    sizeClass: "w-full max-w-[940px]",
    sizes: "(max-width: 767px) 95vw, 940px",
    parallaxStrength: 12,
  },
  {
    id: "eng-seng-20",
    image: "/assets/optimized/eng-seng-featured/eng-seng-20.webp",
    mobileImage: "/assets/optimized/eng-seng-featured/eng-seng-20-sm.webp",
    lqip: "data:image/webp;base64,UklGRgIBAABXRUJQVlA4IPYAAADwBQCdASoUABQAPu1sq1EppaOiqAqpMB2JbACdMoR1AIE5Zi1yDXCPAoMO0AZT0KtZFHvCiMCKwAD+s3l8eWfRuy3gg1SAAIDlEOj7mtXMujW+x9DGQ0t47pGhH+f5E2a7bdU7fIrA+qldXzwj348Zb7GMcoofiXI31tIA8gKnkrDqW4JBT/+/5mutH0yqUGZ2RzrB1j4slSOyK6jdxncU/r0Hff+xCpTC8QubOnbPrFwPcb2bziwD4E4tyYNpt231Y4gT2j5Q+kdZB3vYU+wT+Ws3sxVdfvk5qTN9eooK4O0WMs/tt094+tmV9kMbTMyjKCoZwAA=",
    width: 1254,
    height: 1254,
    aspectClass: "aspect-square",
    sizeClass: "w-full max-w-[820px]",
    sizes: "(max-width: 767px) 95vw, 820px",
    parallaxStrength: 10,
  },
  {
    id: "eng-seng-21",
    image: "/assets/optimized/eng-seng-featured/eng-seng-21.webp",
    mobileImage: "/assets/optimized/eng-seng-featured/eng-seng-21-sm.webp",
    lqip: "data:image/webp;base64,UklGRuQAAABXRUJQVlA4INgAAABwBQCdASoUAA8APu1iqU2ppaOiMAgBMB2JbACdMoHCZ5IBvLBXge40xV18XX4od9iy6CkAAP5f7jFXtRN5ZBy3O8zOtSQf46OIebsGCsKNGF7Njhgp6KlWf9Dil1YLVuSZavjexAjjV1mM1RRySGxVOF7L21+dlW2DWsib5OJXWAnkrE55Mt69JnhF4a47EwnoFLw+lhBMe/AhbX8OWvmQTawRYjS+J9qfk75O48fBVZuPf7HxgNwrHMi367PbjFT2F1fE1x6z05K5o/ByBCmCr0FJPZrEEAA=",
    width: 1440,
    height: 1080,
    aspectClass: "aspect-[4/3]",
    sizeClass: "w-full max-w-[920px]",
    sizes: "(max-width: 767px) 95vw, 920px",
    parallaxStrength: 10,
  },
  {
    id: "eng-seng-22",
    image: "/assets/optimized/eng-seng-featured/eng-seng-22.webp",
    mobileImage: "/assets/optimized/eng-seng-featured/eng-seng-22-sm.webp",
    lqip: "data:image/webp;base64,UklGRgYBAABXRUJQVlA4IPoAAADwBQCdASoUABQAPu1wsFIppiSiqAgBMB2JbACdMoPM03ji1mzX0qUA+5SDva1F2AjCFWRSTzzngAD+1zAW238TBJTZM8WEJLLqD5cxyeYInMAkXRL+FsHSxxpYBJ+PNa78yHXBmdQqJ0WfsUZFsnIYduX0rZWqDCRvcVhtR/k+wAs3aC/R42Qe70eYWjMqceUkZq7pr0vYIJxUVfP5G7PEbrayuZPj1fG3VCrmju0TE7fB6QY1YVEgdUVEwSiAO6fF3H7GUsrCgq0nroDMj4dKnyySAV2ihGgWdBGE+JxV1yKh2vEUGiG1sx4gWt0A6U3VdLPNLo3g/QAA",
    width: 1254,
    height: 1254,
    aspectClass: "aspect-square",
    sizeClass: "w-full max-w-[820px]",
    sizes: "(max-width: 767px) 95vw, 820px",
    parallaxStrength: 10,
  },
  {
    id: "eng-seng-23",
    image: "/assets/optimized/eng-seng-featured/eng-seng-23.webp",
    mobileImage: "/assets/optimized/eng-seng-featured/eng-seng-23-sm.webp",
    lqip: "data:image/webp;base64,UklGRrAAAABXRUJQVlA4IKQAAAAQBQCdASoUAAsAPu1iqU2ppaOiMAgBMB2JbACdMoMYPYDPAP0AAWnYqc2qBAp6g5lAAPfLqmRKwGFpNtWsTW5cUzDu/N461EEAp/UH2PBr6ioyvmG6lcUMFixp1Tvlxkpj32NvDryOJbax6BIoso7/ahnT7ggUCjsSTvn6qOK4J092KoXirGOk7g6ce+lIdmWyRhtjnePlkVwqQqxDwOZeDYAAAA==",
    width: 1440,
    height: 810,
    aspectClass: "aspect-video",
    sizeClass: "w-full max-w-[960px]",
    sizes: "(max-width: 767px) 95vw, 960px",
    parallaxStrength: 12,
  },
  {
    id: "eng-seng-24",
    image: "/assets/optimized/eng-seng-featured/eng-seng-24.webp",
    mobileImage: "/assets/optimized/eng-seng-featured/eng-seng-24-sm.webp",
    lqip: "data:image/webp;base64,UklGRsgAAABXRUJQVlA4ILwAAAAwBQCdASoPABQAPu1iqU2ppaOiMAgBMB2JbACdMoRwN6AFWB7nDyzVaJt00IXxaJ1gAAD+sOz4s90Y4skW2l1b9yqFW5/8zI5fpuvxJ9DyAzHy7uLEZNCQ9LpRniNK2lCi6h9pPCj+Vf5BfYwUeGJ742zz8o94KYp2wkpFszbhgj2C/wccRN7ghvDWS9hRUYO3I6KAvPANEe9qYrVGTSX1xIZFC3Lyixthmdyr9HV7DPuxa6TJPpZbhXgAAA==",
    width: 1080,
    height: 1440,
    aspectClass: "aspect-[3/4]",
    sizeClass: "w-full max-w-[680px]",
    sizes: "(max-width: 767px) 95vw, 680px",
    parallaxStrength: 10,
  },
];

const FX_VARIANTS = [
  "karam-fx--prism-left",
  "karam-fx--glide-right",
  "karam-fx--horizon",
  "karam-fx--aperture",
  "karam-fx--prism-right",
  "karam-fx--slice",
  "karam-fx--curtain",
  "karam-fx--orbit",
  "karam-fx--tilt",
  "karam-fx--drop-left",
  "karam-fx--drop-right",
  "karam-fx--flip-right",
] as const;

interface RevealSlideProps {
  dish: CinematicDish;
  index: number;
  onOpen: (index: number) => void;
}

const RevealSlide = memo(function RevealSlide({ dish, index, onOpen }: RevealSlideProps) {
  const { code, t } = useI18n();
  const localizedAlt = getFeaturedDishAlt(dish.id, index, code);
  const { ref, isVisible } = useRevealInView<HTMLElement>({
    immediate: index < 2,
    threshold: 0.01,
    rootMargin: "0px 0px 420px 0px",
  });

  // Preload the next 3 cards ahead of scroll so every photo opens immediately
  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          observer.disconnect();
          for (const offset of [1, 2, 3]) {
            const target = CINEMATIC_DISHES[index + offset];
            if (!target) continue;
            void preloadResponsiveImage({
              webpMobile: target.mobileImage,
              webpDesktop: target.image,
              mobileBreakpointW: 767,
              high: false,
            });
          }
        }
      },
      { rootMargin: "0px 0px 1600px 0px", threshold: 0.01 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [index, ref]);

  const revealClass = `karam-fx ${FX_VARIANTS[index % FX_VARIANTS.length]} ${
    isVisible ? "karam-fx--visible" : ""
  }`;

  const webpSrcSet = `${dish.mobileImage} 520w, ${dish.image} 880w`;
  const imgClass = `karam-fx-img block h-full w-full object-cover ${
    dish.objectPositionClass ?? "object-center"
  }`;

  return (
    <section
      ref={ref}
      aria-label={t.hero.photoLabel(index + 1, CINEMATIC_DISHES.length)}
      className="relative z-10 flex w-full items-center justify-center px-2.5 py-3 sm:px-6 sm:py-5 md:px-10 md:py-7"
    >
      <button
        type="button"
        onClick={() => onOpen(index)}
        aria-label={t.hero.zoomImageAria(index + 1)}
        className={`cinematic-frame group relative block cursor-pointer p-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f5c928] ${dish.sizeClass} ${dish.aspectClass} ${revealClass}`}
      >
        <div className="absolute inset-0 overflow-hidden">
          <ParallaxFrame strength={dish.parallaxStrength ?? 10}>
            <SafeImage
              src={dish.image}
              lqip={dish.lqip}
              webpSrcSet={webpSrcSet}
              sizes={dish.sizes}
              width={dish.width}
              height={dish.height}
              alt={localizedAlt}
              loading={index < 4 ? "eager" : "lazy"}
              decoding="async"
              fetchPriority={index < 2 ? "high" : "auto"}
              className={imgClass}
            />
          </ParallaxFrame>
        </div>
      </button>
    </section>
  );
});

export function FeaturedDishes() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const { code, t } = useI18n();
  const lightboxItems = useMemo(
    () =>
      CINEMATIC_DISHES.map((d, i) => ({
        id: d.id,
        image: d.image,
        alt: getFeaturedDishAlt(d.id, i, code),
      })),
    [code],
  );

  // Warm the first 4 dishes immediately after hero paints, then gently warm remaining dishes
  useEffect(() => {
    let restTimer: number | undefined;
    const timer = window.setTimeout(() => {
      for (const dish of CINEMATIC_DISHES.slice(0, 4)) {
        void preloadResponsiveImage({
          webpMobile: dish.mobileImage,
          webpDesktop: dish.image,
          mobileBreakpointW: 767,
          high: false,
        });
      }
      restTimer = window.setTimeout(() => {
        for (const dish of CINEMATIC_DISHES.slice(4)) {
          void preloadResponsiveImage({
            webpMobile: dish.mobileImage,
            webpDesktop: dish.image,
            mobileBreakpointW: 767,
            high: false,
          });
        }
      }, 900);
    }, 150);
    return () => {
      window.clearTimeout(timer);
      if (restTimer !== undefined) window.clearTimeout(restTimer);
    };
  }, []);

  return (
    <section
      aria-labelledby="featured-dishes-heading"
      className="cinematic-gallery-root relative z-10 w-full pt-5 pb-6 sm:pt-8 sm:pb-10"
    >
      {/* Section heading */}
      <div className="mx-auto mb-3 max-w-5xl px-3 sm:mb-5 sm:px-6">
        <div className="flex items-center justify-center gap-3 sm:gap-5">
          <span
            aria-hidden="true"
            className="h-[2.5px] w-14 rounded-full bg-gradient-to-r from-[#c99d4a]/60 to-[#fbf0c4] sm:w-28"
          />
          <h2
            id="featured-dishes-heading"
            className="font-display-serif flex flex-wrap items-center justify-center gap-x-[0.26em] text-center text-[24px] leading-tight font-bold tracking-wide [text-shadow:0_2px_12px_rgba(0,0,0,0.72)] sm:text-[34px] md:text-[42px]"
          >
            <MaskedTextReveal
              text={t.hero.featuredLead}
              mode="words"
              className="text-[#fcf0c6]"
            />
            <MaskedTextReveal
              text={t.hero.featuredAccent}
              mode="words"
              delayMs={55}
              className="text-[#e7c673]"
            />
          </h2>
          <span
            aria-hidden="true"
            className="h-[2.5px] w-14 rounded-full bg-gradient-to-l from-[#c99d4a]/60 to-[#fbf0c4] sm:w-28"
          />
        </div>

        <p className="mt-1 text-center text-[15px] font-medium text-[#f3dc93] [text-shadow:0_2px_10px_rgba(0,0,0,0.76)] sm:mt-2 sm:text-[18px]">
          <MaskedTextReveal
            text={t.hero.featuredSubtitle}
            mode="block"
            delayMs={85}
          />
        </p>
      </div>

      {/* Large scrollable editorial dish cards */}
      <div className="flex w-full flex-col">
        {CINEMATIC_DISHES.map((dish, index) => (
          <RevealSlide
            key={dish.id}
            dish={dish}
            index={index}
            onOpen={setActiveIndex}
          />
        ))}
      </div>

      <DishLightbox
        items={lightboxItems}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onChangeIndex={setActiveIndex}
      />
    </section>
  );
}
