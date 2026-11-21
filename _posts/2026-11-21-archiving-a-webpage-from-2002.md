---
layout: post
title:  "Archiving a Webpage from 2002"
date:   2026-11-21 12:00:00 +0000
categories: 
---

I was browsing Wikipedia one evening, as one does, and I read up on the famous [Philip Glass](https://en.wikipedia.org/wiki/Philip_Glass). In the references of one composition I ran into a peculiar site: *glasspages.org*. Glasspages, with an era-appropriate look for the late 90s, had an incredible archive of Philip Glass related information. They had lyrics, composition notes, translations and much more. Sadly, the website went offline in the early 2010s and is now only accessible through the Wayback Machine. 

The Wayback Machine, for those who do not know, is a website that archives snapshots, aka points in time, of hundreds of millions of websites. The non-profit service has existed since 1996 and thousands of pages from pre-2000 are archived as well. 

Anyone who used the Wayback Machine before also knows that it can be excruciably slow to use. While the folks at the [Internet Archive](https://archive.org) are doing amazing work, they cannot conjure server capacity out of thin air.

---

[Donate to the Internet Archive](https://archive.org/donate)

---

So I decided I wanted a faster version of this archive. I also remembered that Neocities - yes, Neocities, that successor to GeoCities - existed and let you host one website for free. A plan was born: I was gonna download all the available archived pages from the Wayback Machine, and reupload it to my Neocities page. 

## Downloading glasspages

I searched for an easy way to download data from the Archive and quickly found [wmd-straw](https://github.com/StrawberryMaster/wayback-machine-downloader), a downloader written in Ruby. Downloading and running the downloader for a single page showed everything worked flawlessly. 

What did not work flawlessly was scaling it up to downloading the whole website: Quickly I ran into ``Server error 429: Too Many Requests``, and got rate limited. The downloader used multiple concurrent threads to download webpages at the same time. But recently, the people at Internet Archive changed their policies for API usage and introduced strict limits on how fast you can bombard their APIs. I had to manually go back into the code and change the limits so that it never exceeded the 24 requests / min the API is restricted to. 

All credit where it is due, the developer of wmd-straw fixed this immediately after reporting and the tool should work now without any manual adjustments.

After having fixed the rate-limiting, it meant waiting: The Wayback Machine had over 1000 pages, images, videos, audios, sheetmusic and various other media to download. To be fair, all of them were tiny and very compressed - remember, the site is from the late 90s - but it still took an absolute age to download them. 

A first cursory check showed tons of sample music, which was a problem: I did not want to have any issues with copyright. I even email-ed the original creators of the website, but even until now have not received an answer. I decided to remove any media that was not images and html files. I figured the images were mostly just covers anyway, which usually are not a problem. 

## Testing the archive

I tried navigating the page locally and immediately noticed an annoying popup that the website shows at every page visit. It is supposed to play an audio called Web Logo that was specifically composed in 2000 for glasspages.org but which I thought had now been lost to time. But I thought wrong, it is actually [uploaded to the Philip Glass Youtube Channel](https://www.youtube.com/watch?v=jd4umUl7GTE). Whoever among the Philip Glass staff had the job to go through the archives and find this obscure, 20-second piece has my utmost thanks. You can read about it on the [Neocities-Archive](https://glasspages.neocities.org/web-logo). 

I also noticed that navigation was quite annoying in another way: There are a ton of external links on the website, which lead to different, late 1990s era webpages. At that point it was 3 AM so I decided to ask AI to write me a simple script to display a html pop-up that not just showed information about the archive, but also a button to replace any external links with links to their corresponding Wayback Archive page. This immediately made the website infinitely more useable. 

![Pop-up describing this archive of glasspages.org](/assets/glasspages/glasspages-popup.png)

Having now inserted this HTML snippet into all downloaded webpages, I uploaded it to Neocities. This took miliseconds compared to downloading, the whole website is around 13.2 MB, which is tiny compared to most modern websites. The website works amazingly. Obviously, most media is missing, but this is to be expected from an old website like this. And anyway, I can find most of that from other sources pretty easily and in much better quality. 

## Final Thoughts

I want to obviously thank the original creators of glasspages.org for all their effort creating this amazing site. With this archive, I can finally read up on all these old compositions without having to deal with the extremely slow archive.

---

- **Visit [glasspages.neocities.org](https://glasspages.neocities.org)**
- [Donate to the Internet Archive](https://archive.org/donate)
- [Listen to Web Pages](https://www.youtube.com/watch?v=jd4umUl7GTE)

