+++
title = "dustyPad: Turn an old iPad into a remote control for your Mac"
date = 2026-11-30
description = "dustyPad turns an old iPad into a control panel for your Mac. Plus a quick monthly recap and an optional 3D-printed frame."
[taxonomies]
tags = ["tutorial", "hardware", "software", "mac", "ipad", "dashboard", "browser", "smart-home"]
[extra]
vgwort = "https://vg04.met.vgwort.de/na/dc3ba8d8680744d68b11f0c81d6e8c04"
comment = true
+++

# The old iPad has a job again

Toward the end of most months, I think: there’s not much to post about this time. Then I run through what I’ve actually done: tried out the Inkling 2 Mini, used DeepSeek to write a game for feiafanga, updated feiafanga itself. And that’s just what comes to mind first.

AI lets me try more ideas than I used to. That doesn’t mean I write about more of them. By then I’m usually already on to the next idea. My friend [J.](https://enthusiastic.dev/blog/agent-skills-nicht-aus-dem-nebel-bauen/), on the other hand, always seems to find something to post about. So this time I’m taking a page out of J.’s book and picking just one thing: an old iPad that’s been gathering dust since I bought it. So it’s… dusty. Ha. Ha. Ha.

<figure>
  <img src="/posts/dustypad-altes-ipad-macropad/images/signal-2026-11-17-16-32-20-478.jpg" alt="Dusty iPad running dustyPad in a yellow 3D-printed frame">
  <h4>The iPad is back on my desk, in a frame I printed myself.</h4>
</figure>

## Too old for new apps, still good for buttons, switches, whatever

I once set up an old iPad as a smart home dashboard and then promptly put it back in the drawer. You don’t need a particularly fast tablet for a few switches and readouts. It just needs to turn on, connect to Wi-Fi, and open a web page.

That’s where [dustyPad](https://dustypad.com/) comes in. Now you know what I mean. The app turns an old tablet into a *macropad*. That sounds like specialist gear, but it’s really just a control panel with buttons you can set up yourself. Tap one to pause your music, tap another to mute your mic. There’s room beside them for a clock, the song that’s playing, or a volume slider.

What I like about it is that I don’t have to buy anything new. I already have a screen. It just spends a surprising amount of time in a drawer.

## What you need and how to get started

Your Mac needs macOS 13 Ventura or later. On the iPad, the developer says Safari on iOS 9 or later is enough. It doesn’t have to be an iPad, either: an Android tablet, a Fire tablet, or even an old smartphone with a browser can do the job. Both devices need to be on the same Wi-Fi network.

1. [Download dustyPad for macOS](https://github.com/mknarciso/dustypad-releases/releases), install it, and open it. It’ll appear in your Mac’s menu bar.
2. On the tablet, open the address dustyPad shows on your Mac. There’s nothing to install on the tablet itself.
3. Enter the six-digit code shown on your Mac. It’s single-use and, according to the developer, changes every five minutes.
4. On the Mac, arrange the buttons and widgets the way you want them to appear on the tablet.

<figure>
  <img src="/posts/dustypad-altes-ipad-macropad/images/signal-2026-11-21-11-51-30-797.jpg" alt="iPad in a red frame showing the dustyPad interface">
  <h4>The finished layout, with a clock, a volume slider, a mic button, and media controls.</h4>
</figure>

The Mac does the work; the tablet shows the buttons. If the Mac is off or dustyPad isn’t running, there’s no control panel. And unlike my smart home dashboard, dustyPad is mainly there to control the Mac. If what you really want is to switch lights on and off and check sensor readings, you’re better off with a dedicated [smart home dashboard](https://simeon.staneks.de/posts/ipad-air-gen1-dashboard-cheap-and-funny/).

According to the developer, you don’t need an account or a cloud service for everyday use. The devices talk directly over your local network. The app goes online for the weather forecast, to verify the Pro license, and to check for updates.

## Which buttons do you actually need?

I’d start with three things: play/pause, a volume slider, and a big mute button. On a video call, a button on your desk is easier than hunting for the right window. And if there’s room left, I’d put the song title there too. No need to open the music app just to see what’s playing.

The free version covers all of that. It can also open apps and websites, and it comes with two themes. Pro is a one-time purchase, not a subscription. It’s mainly worth a look if you want to put your own keyboard shortcuts or actions from Apple’s Shortcuts app on a button. You also get timers, a world clock, and system stats.

A tablet isn’t quite a replacement for a Stream Deck. You can find physical buttons without looking. But on the tablet, I can make the mute button big enough that even I can hit it at six in the morning. And there’s still room for a clock.

## An optional frame for the iPad Air

A tablet stand is enough to try it out. You don’t need a 3D printer to use dustyPad. Still, I wanted a frame that fit my first-generation iPad Air, so I built a [frame configurator](konfigurator/index.html).

In the browser, you can choose how thick the frame should be, where the charging cable comes out, and whether you want feet. The iPad sits in landscape orientation and slides in from the top. The frame is sized for the original iPad Air (240 × 169.5 × 7.5 mm), not every tablet that runs dustyPad.

When you’re ready to print, you can export individual OpenSCAD files. That’s the route the configurator recommends for getting the cleanest STL export.

<figure>
  <img src="/posts/dustypad-altes-ipad-macropad/images/signal-2026-11-21-11-50-36-478.jpg" alt="Dark blue frame with turquoise side pieces and an iPad fitted inside">
  <h4>The first version, in blue and turquoise.</h4>
</figure>

<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 1rem;">
  <figure>
    <img src="/posts/dustypad-altes-ipad-macropad/images/signal-2026-11-21-11-50-44-111.jpg" alt="Back of an iPad Air in a turquoise 3D-printed frame">
    <h4>The frame from the back.</h4>
  </figure>
  <figure>
    <img src="/posts/dustypad-altes-ipad-macropad/images/signal-2026-11-21-11-51-39-175.jpg" alt="Side view of the red 3D-printed iPad frame">
    <h4>The cable runs out through the side.</h4>
  </figure>
</div>

## Give it a try

If you already have a compatible Mac and an old tablet, I’d start with the free version and a few big buttons. You can decide later whether to print a frame, buy Pro, or go back to using the keys on your keyboard.

And if all the iPad ends up doing is pausing my music and telling me whether my mic is on, that’s still two more jobs than it had before.