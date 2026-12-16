---
type: chapter
book: bulletproof-problem-solving
chapter: 1
title: Learn the Bulletproof Problem Solving Approach
description: How do you get from a messy problem to a first answer you can test?
pages: "1-30"
pdf_pages: "31-60"
tags: [problem-solving, logic-trees, hypothesis-testing, prioritization]
status: draft
---

## In 30 seconds

Write down the decision you need to make. Break it into questions and ask **which answer could change what you do**. Test that question first. Give your best recommendation with the evidence you have today, then revise it as you learn. Conn and McLean call this an iterative cycle because new evidence can change even the original question.

## Key ideas

### The one-day answer

At any point, you should be able to explain your current answer, what supports it and what you still need to test. Making that first answer explicit gives someone else a chance to challenge your reasoning early. A useful hypothesis is one you can imagine abandoning. *(pp. 3–4, 13)*

### Logic trees and pruning

A **logic tree** puts the main question at the top and the smaller questions underneath. Try different ways of splitting the problem until the branches suggest specific tests. Then **prune** the branches that have little effect on the choice or that you can do little about. *(pp. 5–7)*

For example, when Charles’s family compared towns, safety mattered to them. But the shortlisted towns were similarly safe. More research on safety would do little to help them choose. A factor can be important and still have very little value for a particular decision. *(pp. 17–21)*

## The seven-step cycle

| Step | Question to ask |
| --- | --- |
| 1. Define | Who needs to decide what, by when, and how will they judge success? |
| 2. Break it down | Which smaller questions would let us answer the main one? |
| 3. Prioritize | Which branches have the biggest effect, and which can we influence? |
| 4. Plan | Who will test each important assumption, how and by when? |
| 5. Analyze | What does a rough estimate tell us? Where would more precision change the decision? |
| 6. Synthesize | What do the findings mean together? Does the evidence still support our first answer? |
| 7. Communicate | What action should the decision maker take, and why? |

The authors suggest working through a quick first pass with what you know. Use the gaps it exposes to guide the next pass. *(pp. 3–7, 28–29)*

## Worked example from the book

**Should Rob install solar panels now or wait for prices to fall?** *(pp. 12–17)*

Rob wanted an acceptable payback period, a good reason to act now and a meaningful cut in emissions. He tested payback first because a poor result could rule out the project immediately.

- **Payback.** At just over $6,000 installed and roughly $1,500 saved each year, the system would pay for itself in about four years. His limit was ten.
- **Timing.** Waiting three years would forgo about $4,500 in savings. The installation price would have to fall by roughly three quarters to offset that loss under his assumptions.
- **Emissions.** His estimate also cleared the household’s target for reducing its carbon footprint.

Rob chose to install. The useful move was turning “Will prices fall?” into “How far would prices have to fall to make waiting worthwhile?” The figures belong to this household’s 2017 case.

### Other ways to structure a decision

- **Airport capacity** *(pp. 8–12)*. Compare supply with demand. Then examine the factors planners can influence, such as how many passengers each flight carries.
- **Choosing a town** *(pp. 17–22)*. Agree on weights for competing priorities. If two places score almost equally, see whether a small change in those weights reverses the ranking.
- **Raising prices** *(pp. 22–25)*. Estimate how much sales volume could fall before a price increase loses its benefit. Check that risk with customers.
- **School funding** *(pp. 25–27)*. Compare where the proposed money would go with the factors the analysis suggests would improve outcomes.

## Practical application

*AI-generated example for a frontend team*

A team wants to make its dashboard usable within two seconds. Should it spend the next sprint splitting the JavaScript bundle?

Start by separating time spent waiting for data from time spent loading and rendering the interface. In a performance trace, check which work actually delays the first usable screen. Some of it may overlap.

A one-day answer might be “We suspect the initial data request is the bottleneck. Tomorrow we’ll replay the same page with an instant response. If the screen is still slow, we’ll check script execution and rendering before choosing a fix.”

## Common mistakes

- Treating the first hypothesis as a commitment. Name the evidence that would change your mind.
- Researching every branch equally. Ask what you would do differently if you knew the answer.
- Stopping at a list of findings. Explain how they change the decision.

## Review questions

1. What should you be able to say after one day of investigating a problem?
2. Why was it reasonable to prune safety from the comparison of towns?
3. Why did Rob compare the possible drop in installation cost with three years of savings?
4. What result in the dashboard experiment would weaken the team’s hypothesis?
5. How does synthesizing the evidence differ from communicating a recommendation?

[Back to Bulletproof Problem Solving](./index.md)
