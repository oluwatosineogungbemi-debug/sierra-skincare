# Sierra Skincare
A responsive, buildless HTML/CSS/JavaScript implementation of the user-provided Ikizo Figma frame (2525:11033).

The static site is served from dist/. All Figma images, icons and fonts are local. The desktop frame was 1514px wide. Smaller screens are responsive adaptations because the provided frame is desktop-only.

The mission video is a muted nine-second extract of cottonbro studio's royalty-free Pexels footage, "A Woman Rubbing Lotion n Her Shoulder And Arm": https://www.pexels.com/video/girl-bed-bedroom-getting-ready-4153586/
The same close-up is separately cropped into landscape (16:9) and portrait (9:16) video and poster files. The source changes at the mobile breakpoint. Testimonial portraits retain fixed columns with one expanded testimonial; on smaller screens the comment spans all three columns.

Navigation, prototype quiz, draggable product carousel, testimonial selection, FAQ accordion, and newsletter validation are implemented. The quiz, product details, social URLs and newsletter are frontend-only placeholders until brand copy, URLs, and integrations are provided. The first FAQ answer is the one supplied in Figma.

Local preview: serve dist/ with any static file server.

## Deploy on Vercel
Extract this ZIP, upload the extracted files and folders into a GitHub repository, then import the repository in Vercel using the Other framework preset. Leave the build command empty and serve the repository root as the output directory. No environment variables or dependencies are required.
