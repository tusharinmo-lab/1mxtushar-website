export type ToolEngine =
  | "image"
  | "pdf"
  | "calc"
  | "dev"
  | "text"
  | "media"
  | "ai";

export type ToolItem = {
  slug: string;
  name: string;
  category: string;
  description: string;
  engine: ToolEngine;
  mode: string;
};

export const toolCategories = [
  "Image Tools",
  "PDF Tools",
  "Word, Excel & Document Tools",
  "Calculator Tools",
  "Developer Tools",
  "Text & Writing Tools",
  "SEO & Marketing Tools",
  "Everyday Utility Tools",
  "Video Tools",
  "Audio Tools",
  "AI-Powered Tools",
  "Education & Student Tools",
  "India-Specific Tools",
] as const;

type RawTool = [name: string, category: string, engine: ToolEngine, mode: string, description: string];

const rawTools: RawTool[] = [
  // 1. Image Tools (25)
  ["Image to PDF", "Image Tools", "image", "img-to-pdf", "Convert one or multiple images into a single downloadable PDF."],
  ["PDF to Image", "Image Tools", "pdf", "pdf-to-img", "Render PDF pages to PNG/JPG images directly in your browser."],
  ["Image Compressor", "Image Tools", "image", "compress", "Reduce image file size with adjustable quality slider."],
  ["Image Resizer", "Image Tools", "image", "resize", "Resize images to exact pixel width and height."],
  ["Image Cropper", "Image Tools", "image", "crop", "Crop images to custom aspect ratios or pixel dimensions."],
  ["Image Rotator", "Image Tools", "image", "rotate", "Rotate images 90°, 180°, 270°, or any custom angle."],
  ["Image Flipper", "Image Tools", "image", "flip", "Flip images horizontally or vertically in one click."],
  ["JPG to PNG", "Image Tools", "image", "convert-png", "Convert JPG/JPEG photos to lossless PNG."],
  ["PNG to JPG", "Image Tools", "image", "convert-jpg", "Convert PNG images to lightweight JPG."],
  ["WEBP to JPG", "Image Tools", "image", "convert-jpg", "Convert WebP images into standard JPG format."],
  ["JPG to WEBP", "Image Tools", "image", "convert-webp", "Convert JPG images to modern WebP for faster web loading."],
  ["PNG to WEBP", "Image Tools", "image", "convert-webp", "Convert PNG images to smaller WebP files."],
  ["SVG to PNG", "Image Tools", "image", "convert-png", "Export SVG vector graphics to crisp high-res PNG."],
  ["HEIC to JPG", "Image Tools", "image", "convert-jpg", "Convert iPhone HEIC/image files to JPG in browser."],
  ["Image to Base64", "Image Tools", "image", "to-base64", "Encode any image into a copyable Base64 Data URL."],
  ["Base64 to Image", "Image Tools", "image", "from-base64", "Decode a Base64 string back into a downloadable image."],
  ["Background Remover", "Image Tools", "image", "bg-remove", "Remove solid/light backgrounds cleanly on canvas."],
  ["Image Color Picker", "Image Tools", "image", "color-pick", "Click anywhere on an image to copy HEX and RGB colors."],
  ["Image Metadata Viewer", "Image Tools", "image", "metadata", "Inspect image dimensions, format, size, and aspect ratio."],
  ["Blur Image", "Image Tools", "image", "blur", "Apply adjustable Gaussian blur to protect sensitive details."],
  ["Add Watermark to Image", "Image Tools", "image", "watermark", "Overlay custom text watermark on any image."],
  ["Passport Photo Maker", "Image Tools", "image", "passport", "Create standard 3.5×4.5 cm or 2×2 inch passport photos."],
  ["Photo Collage Maker", "Image Tools", "image", "collage", "Combine multiple photos into a clean side-by-side grid."],
  ["Meme Generator", "Image Tools", "image", "meme", "Add bold top & bottom caption text to any image."],
  ["QR Code Image Generator", "Image Tools", "media", "qr-gen", "Generate high-resolution QR code PNG/SVG images."],

  // 2. PDF Tools (30)
  ["Merge PDF", "PDF Tools", "pdf", "merge", "Combine multiple PDF files into one document."],
  ["Split PDF", "PDF Tools", "pdf", "split", "Split a PDF into individual pages or custom ranges."],
  ["Compress PDF", "PDF Tools", "pdf", "compress", "Optimize and re-save PDF structure for smaller size."],
  ["PDF to JPG", "PDF Tools", "pdf", "pdf-to-img", "Export PDF pages as JPG images."],
  ["JPG to PDF", "PDF Tools", "image", "img-to-pdf", "Convert JPG images into a clean PDF document."],
  ["Word to PDF", "PDF Tools", "pdf", "text-to-pdf", "Convert document text or DOCX content into PDF."],
  ["Excel to PDF", "PDF Tools", "pdf", "text-to-pdf", "Convert spreadsheet/CSV tables into a PDF document."],
  ["PPT to PDF", "PDF Tools", "pdf", "text-to-pdf", "Convert presentation notes/slides text into PDF."],
  ["PDF to Word", "PDF Tools", "pdf", "pdf-to-text", "Extract readable text from PDF for Word editing."],
  ["PDF to Excel", "PDF Tools", "pdf", "pdf-to-text", "Extract PDF text/tabular data for Excel/CSV."],
  ["PDF to PowerPoint", "PDF Tools", "pdf", "pdf-to-text", "Extract PDF slide text and structure."],
  ["PDF Rotator", "PDF Tools", "pdf", "rotate", "Rotate all or selected PDF pages by 90°, 180°, or 270°."],
  ["PDF Unlocker", "PDF Tools", "pdf", "inspect", "Inspect and re-save accessible PDFs cleanly."],
  ["PDF Protector", "PDF Tools", "pdf", "watermark", "Stamp confidential watermark & metadata onto PDF."],
  ["Add Watermark to PDF", "PDF Tools", "pdf", "watermark", "Add custom diagonal watermark text to every PDF page."],
  ["Remove PDF Pages", "PDF Tools", "pdf", "remove-pages", "Delete unwanted page numbers from a PDF."],
  ["Extract PDF Pages", "PDF Tools", "pdf", "extract-pages", "Extract specific pages into a new PDF file."],
  ["Reorder PDF Pages", "PDF Tools", "pdf", "reorder", "Reverse or reorder pages in your PDF document."],
  ["PDF Page Numbering", "PDF Tools", "pdf", "page-numbers", "Add automatic page numbers to the footer of every page."],
  ["PDF Editor", "PDF Tools", "pdf", "watermark", "Annotate, stamp text, and update PDF pages."],
  ["PDF Signer", "PDF Tools", "pdf", "watermark", "Stamp your name/signature text onto a PDF document."],
  ["PDF Metadata Viewer", "PDF Tools", "pdf", "metadata", "View PDF page count, title, author, producer, and size."],
  ["PDF OCR", "PDF Tools", "pdf", "pdf-to-text", "Extract embedded text & inspect PDF page content."],
  ["PDF Scanner", "PDF Tools", "image", "img-to-pdf", "Turn scanned photos/documents into a multi-page PDF."],
  ["Compare Two PDFs", "PDF Tools", "pdf", "compare", "Compare page counts, sizes, and metadata of two PDFs."],
  ["PDF to Text", "PDF Tools", "pdf", "pdf-to-text", "Extract plain text content from PDF files."],
  ["Text to PDF", "PDF Tools", "pdf", "text-to-pdf", "Convert plain text or notes into a formatted PDF."],
  ["PDF Form Filler", "PDF Tools", "pdf", "form-fill", "Inspect and fill AcroForm fields inside a PDF."],
  ["PDF Booklet Maker", "PDF Tools", "pdf", "reorder", "Arrange PDF pages for booklet/print ordering."],
  ["Repair PDF", "PDF Tools", "pdf", "compress", "Re-serialize and clean PDF cross-reference structure."],

  // 3. Word, Excel & Document Tools (20)
  ["Word to HTML", "Word, Excel & Document Tools", "text", "md-html", "Convert formatted text/Markdown into clean HTML."],
  ["Word to TXT", "Word, Excel & Document Tools", "text", "clean-spaces", "Strip formatting and export clean plain text."],
  ["Excel to CSV", "Word, Excel & Document Tools", "dev", "json-csv", "Convert tabular data / JSON into clean CSV."],
  ["CSV to Excel", "Word, Excel & Document Tools", "dev", "csv-json", "Parse CSV data into structured table & JSON/TSV."],
  ["CSV to JSON", "Word, Excel & Document Tools", "dev", "csv-json", "Convert CSV rows into a formatted JSON array."],
  ["JSON to CSV", "Word, Excel & Document Tools", "dev", "json-csv", "Convert JSON arrays into downloadable CSV files."],
  ["TXT to Word", "Word, Excel & Document Tools", "text", "doc-export", "Convert plain text into a downloadable .doc file."],
  ["DOCX Merger", "Word, Excel & Document Tools", "text", "doc-merge", "Combine multiple text/document sections into one file."],
  ["Word Counter", "Word, Excel & Document Tools", "text", "word-count", "Count words, characters, sentences, and reading time."],
  ["Character Counter", "Word, Excel & Document Tools", "text", "word-count", "Count characters with and without spaces in real time."],
  ["Remove Duplicate Lines", "Word, Excel & Document Tools", "text", "dedupe-lines", "Remove repeated lines from lists and documents."],
  ["Text Case Converter", "Word, Excel & Document Tools", "text", "case", "Convert text to UPPERCASE, lowercase, Title Case, camelCase."],
  ["Find and Replace Text", "Word, Excel & Document Tools", "text", "find-replace", "Search and replace words or regex patterns in bulk text."],
  ["Lorem Ipsum Generator", "Word, Excel & Document Tools", "text", "lorem", "Generate placeholder paragraphs, sentences, or words."],
  ["Markdown to HTML", "Word, Excel & Document Tools", "text", "md-html", "Convert Markdown syntax into clean, copyable HTML."],

  // 4. Calculator Tools (25)
  ["Basic Calculator", "Calculator Tools", "calc", "basic", "Fast, clean arithmetic calculator for everyday math."],
  ["Scientific Calculator", "Calculator Tools", "calc", "scientific", "Trigonometry, powers, logs, roots, and constants."],
  ["Age Calculator", "Calculator Tools", "calc", "age", "Calculate exact age in years, months, days, and next birthday."],
  ["Date Calculator", "Calculator Tools", "calc", "date-diff", "Find exact days, weeks, and months between two dates."],
  ["Percentage Calculator", "Calculator Tools", "calc", "percentage", "Calculate X% of Y, percentage change, and ratios."],
  ["GST Calculator", "Calculator Tools", "calc", "gst", "Calculate GST inclusive & exclusive amounts (5%, 12%, 18%, 28%)."],
  ["Discount Calculator", "Calculator Tools", "calc", "discount", "Find final sale price and total savings after discount."],
  ["EMI Calculator", "Calculator Tools", "calc", "emi", "Calculate monthly loan EMI, total interest, and total payable."],
  ["Loan Calculator", "Calculator Tools", "calc", "emi", "Plan home, car, or personal loan repayments accurately."],
  ["Interest Calculator", "Calculator Tools", "calc", "simple-interest", "Calculate simple interest and maturity amount."],
  ["Compound Interest Calculator", "Calculator Tools", "calc", "compound-interest", "Calculate compound growth with custom compounding frequency."],
  ["SIP Calculator", "Calculator Tools", "calc", "sip", "Estimate mutual fund SIP wealth over years."],
  ["BMI Calculator", "Calculator Tools", "calc", "bmi", "Check Body Mass Index and healthy weight category."],
  ["BMR Calculator", "Calculator Tools", "calc", "bmr", "Calculate Basal Metabolic Rate using Mifflin-St Jeor."],
  ["Calorie Calculator", "Calculator Tools", "calc", "calorie", "Estimate daily calorie needs by activity level."],
  ["Time Calculator", "Calculator Tools", "calc", "time-add", "Add or subtract hours, minutes, and seconds."],
  ["Salary Calculator", "Calculator Tools", "calc", "salary", "Estimate monthly in-hand salary from annual CTC."],
  ["Profit & Loss Calculator", "Calculator Tools", "calc", "profit-loss", "Calculate profit/loss amount and margin percentage."],
  ["CGPA Calculator", "Calculator Tools", "calc", "cgpa", "Calculate CGPA and equivalent percentage."],
  ["GPA Calculator", "Calculator Tools", "calc", "gpa", "Compute semester GPA from course grades and credits."],
  ["Electricity Bill Calculator", "Calculator Tools", "calc", "electricity", "Estimate monthly electricity bill from units (kWh) & rate."],
  ["Fuel Cost Calculator", "Calculator Tools", "calc", "fuel", "Calculate trip fuel cost from distance, mileage, and price."],
  ["Speed Calculator", "Calculator Tools", "calc", "speed", "Compute speed, distance, or time from any two values."],
  ["Data Storage Calculator", "Calculator Tools", "calc", "storage", "Convert between KB, MB, GB, TB, and PB."],
  ["Ratio Calculator", "Calculator Tools", "calc", "ratio", "Simplify ratios and solve proportional values."],

  // 5. Developer Tools (25)
  ["JSON Formatter", "Developer Tools", "dev", "json-format", "Beautify and indent raw JSON with syntax validation."],
  ["JSON Validator", "Developer Tools", "dev", "json-format", "Validate JSON syntax and pinpoint parse errors."],
  ["JSON to XML", "Developer Tools", "dev", "json-xml", "Convert JSON objects into formatted XML."],
  ["XML to JSON", "Developer Tools", "dev", "xml-json", "Parse XML documents into clean JSON."],
  ["HTML Formatter", "Developer Tools", "dev", "html-format", "Indent and format messy HTML markup."],
  ["CSS Minifier", "Developer Tools", "dev", "css-min", "Compress CSS by stripping whitespace and comments."],
  ["JavaScript Minifier", "Developer Tools", "dev", "js-min", "Minify JavaScript code for smaller bundle size."],
  ["SQL Formatter", "Developer Tools", "dev", "sql-format", "Format SQL queries with clean keyword alignment."],
  ["SQL Beautifier", "Developer Tools", "dev", "sql-format", "Beautify complex SELECT/JOIN SQL statements."],
  ["Base64 Encoder", "Developer Tools", "dev", "base64-enc", "Encode plain text or UTF-8 strings to Base64."],
  ["Base64 Decoder", "Developer Tools", "dev", "base64-dec", "Decode Base64 strings back to readable text."],
  ["URL Encoder", "Developer Tools", "dev", "url-enc", "Percent-encode URLs and query parameters safely."],
  ["URL Decoder", "Developer Tools", "dev", "url-dec", "Decode percent-encoded URL strings."],
  ["UUID Generator", "Developer Tools", "dev", "uuid", "Generate bulk v4 UUIDs using Web Crypto API."],
  ["Password Generator", "Developer Tools", "dev", "password", "Generate strong random passwords with custom rules."],
  ["Hash Generator", "Developer Tools", "dev", "hash", "Generate SHA-1, SHA-256, and SHA-512 hashes in browser."],
  ["MD5 Generator", "Developer Tools", "dev", "md5", "Compute 32-character MD5 checksums for any text."],
  ["SHA256 Generator", "Developer Tools", "dev", "hash", "Generate cryptographic SHA-256 digests instantly."],
  ["Regex Tester", "Developer Tools", "dev", "regex", "Test regular expressions with live match highlighting."],
  ["JWT Decoder", "Developer Tools", "dev", "jwt", "Inspect JWT header, payload, and expiration locally."],
  ["Unix Timestamp Converter", "Developer Tools", "dev", "unix", "Convert Unix epoch seconds/ms to human dates and back."],
  ["Color Code Converter", "Developer Tools", "dev", "color", "Convert between HEX, RGB, and HSL color values."],
  ["HTML Entity Encoder", "Developer Tools", "dev", "html-entity", "Escape or unescape HTML entities (<, >, &, quotes)."],
  ["QR Code Generator", "Developer Tools", "media", "qr-gen", "Generate QR codes for URLs, text, Wi-Fi, or contacts."],
  ["Cron Expression Generator", "Developer Tools", "dev", "cron", "Build and preview standard 5-field cron schedules."],

  // 6. Text & Writing Tools (20)
  ["Sentence Counter", "Text & Writing Tools", "text", "word-count", "Count sentences, paragraphs, words, and characters."],
  ["Case Converter", "Text & Writing Tools", "text", "case", "Switch between Upper, Lower, Title, and Sentence case."],
  ["Text Reverser", "Text & Writing Tools", "text", "reverse", "Reverse characters or word order instantly."],
  ["Remove Extra Spaces", "Text & Writing Tools", "text", "clean-spaces", "Trim and collapse extra spaces and blank lines."],
  ["Remove Duplicate Words", "Text & Writing Tools", "text", "dedupe-words", "Strip repeated words from text cleanly."],
  ["Text Diff Checker", "Text & Writing Tools", "text", "diff", "Compare two blocks of text line-by-line for changes."],
  ["Text Sorter", "Text & Writing Tools", "text", "sort", "Sort lines alphabetically (A–Z, Z–A) or by length."],
  ["Random Text Generator", "Text & Writing Tools", "text", "lorem", "Generate random sample paragraphs for layouts."],
  ["Slug Generator", "Text & Writing Tools", "text", "slug", "Convert titles into clean SEO-friendly URL slugs."],
  ["Fancy Text Generator", "Text & Writing Tools", "text", "fancy", "Convert text into stylish Unicode fonts for bios."],
  ["Small Text Generator", "Text & Writing Tools", "text", "small", "Convert normal text into superscript / small-caps."],
  ["Invisible Character Generator", "Text & Writing Tools", "text", "invisible", "Copy zero-width & blank characters for bios/forms."],
  ["Speech to Text", "Text & Writing Tools", "text", "stt", "Dictate notes using your browser's Speech Recognition."],
  ["Text to Speech", "Text & Writing Tools", "text", "tts", "Listen to any text spoken aloud with voice controls."],
  ["Grammar Checker", "Text & Writing Tools", "ai", "grammar", "Fix spelling, punctuation, and grammar clarity."],
  ["Plagiarism Checker", "Text & Writing Tools", "text", "diff", "Compare two drafts side-by-side for overlap."],
  ["Readability Checker", "Text & Writing Tools", "text", "readability", "Calculate Flesch Reading Ease score and grade level."],
  ["Keyword Density Checker", "Text & Writing Tools", "text", "density", "Analyze top keywords and frequency percentages."],

  // 7. SEO & Marketing Tools (20)
  ["Meta Title Generator", "SEO & Marketing Tools", "dev", "meta-gen", "Craft SEO meta titles with pixel/character length check."],
  ["Meta Description Generator", "SEO & Marketing Tools", "dev", "meta-gen", "Write compelling Google SERP meta descriptions."],
  ["Robots.txt Generator", "SEO & Marketing Tools", "dev", "robots-gen", "Generate valid robots.txt rules and sitemap links."],
  ["Sitemap Generator", "SEO & Marketing Tools", "dev", "sitemap-gen", "Generate XML sitemap files from a list of URLs."],
  ["Schema Markup Generator", "SEO & Marketing Tools", "dev", "schema-gen", "Generate JSON-LD schema for Business, Article, or FAQ."],
  ["Open Graph Preview", "SEO & Marketing Tools", "dev", "og-preview", "Preview how your link looks on WhatsApp, X, and LinkedIn."],
  ["SERP Snippet Preview", "SEO & Marketing Tools", "dev", "meta-gen", "Preview your page title, URL, and snippet on Google."],
  ["URL Slug Generator", "SEO & Marketing Tools", "text", "slug", "Create clean, lowercase, hyphenated URL slugs."],
  ["UTM Builder", "SEO & Marketing Tools", "dev", "utm", "Build trackable campaign URLs with UTM parameters."],
  ["Hashtag Generator", "SEO & Marketing Tools", "ai", "hashtags", "Generate niche hashtags for Instagram, YouTube & X."],
  ["YouTube Title Generator", "SEO & Marketing Tools", "ai", "yt-title", "Generate clickable YouTube video title ideas."],
  ["YouTube Tag Generator", "SEO & Marketing Tools", "ai", "yt-tags", "Generate relevant YouTube SEO tags from your topic."],
  ["YouTube Thumbnail Downloader", "SEO & Marketing Tools", "dev", "yt-thumb", "Fetch HD/MaxRes thumbnails from any YouTube video URL."],
  ["Favicon Generator", "SEO & Marketing Tools", "image", "favicon", "Generate 16×16, 32×32, and 180×180 PNG favicons."],
  ["Backlink Checker", "SEO & Marketing Tools", "dev", "utm", "Inspect URL parameters and canonical/UTM structure."],
  ["Website Screenshot Tool", "SEO & Marketing Tools", "dev", "og-preview", "Preview link cards and page metadata."],
  ["Website Speed Checker", "SEO & Marketing Tools", "media", "speed-test", "Measure network download latency & throughput."],

  // 8. Everyday Utility Tools (20)
  ["QR Code Scanner", "Everyday Utility Tools", "media", "qr-scan", "Scan QR codes using your webcam or an uploaded image."],
  ["Barcode Generator", "Everyday Utility Tools", "media", "barcode-gen", "Generate crisp Code-128 / SVG barcodes for products."],
  ["Barcode Reader", "Everyday Utility Tools", "media", "qr-scan", "Detect and decode barcodes from image or camera."],
  ["Random Number Generator", "Everyday Utility Tools", "media", "rand-num", "Generate random numbers within any min/max range."],
  ["Random Name Generator", "Everyday Utility Tools", "media", "rand-name", "Pick random names or draw winners from a list."],
  ["Random Team Generator", "Everyday Utility Tools", "media", "rand-team", "Split a list of players into balanced random teams."],
  ["Stopwatch", "Everyday Utility Tools", "media", "stopwatch", "Precision stopwatch with lap timing."],
  ["Countdown Timer", "Everyday Utility Tools", "media", "timer", "Set minutes/seconds countdown with audio alert."],
  ["Alarm Clock", "Everyday Utility Tools", "media", "alarm", "Browser alarm clock with custom time and alert sound."],
  ["World Clock", "Everyday Utility Tools", "media", "world-clock", "Live time across India (IST), US, UK, UAE, and Japan."],
  ["Calendar", "Everyday Utility Tools", "media", "calendar", "Clean interactive monthly calendar viewer."],
  ["Unit Converter", "Everyday Utility Tools", "calc", "unit", "Convert length, weight, temperature, and volume units."],
  ["Currency Converter", "Everyday Utility Tools", "calc", "currency", "Convert INR, USD, EUR, GBP, AED with editable rates."],
  ["Temperature Converter", "Everyday Utility Tools", "calc", "temp", "Convert Celsius, Fahrenheit, and Kelvin."],
  ["Length Converter", "Everyday Utility Tools", "calc", "length", "Convert meters, km, feet, inches, miles, and cm."],
  ["Weight Converter", "Everyday Utility Tools", "calc", "weight", "Convert kg, grams, pounds, ounces, and tons."],
  ["Time Zone Converter", "Everyday Utility Tools", "media", "world-clock", "Compare times across global time zones."],
  ["Internet Speed Calculator", "Everyday Utility Tools", "media", "speed-test", "Test live download speed & ping in your browser."],

  // 9. Video Tools (20)
  ["Video Compressor", "Video Tools", "media", "video-proc", "Re-encode or trim video in browser via Canvas/MediaRecorder."],
  ["Video to MP3", "Video Tools", "media", "video-audio", "Play video and record/extract audio track in browser."],
  ["Video to GIF", "Video Tools", "media", "video-thumb", "Capture frames and preview clips from any video."],
  ["GIF to Video", "Video Tools", "media", "video-proc", "Inspect and play animated media."],
  ["Video Trimmer", "Video Tools", "media", "video-proc", "Set start/end timestamps and export trimmed clip."],
  ["Video Merger", "Video Tools", "media", "video-proc", "Queue and play/merge video clips sequentially."],
  ["Video Cropper", "Video Tools", "media", "video-proc", "Crop video viewport on HTML5 canvas."],
  ["Video Resizer", "Video Tools", "media", "video-proc", "Resize video canvas output dimensions."],
  ["Video Rotator", "Video Tools", "media", "video-proc", "Rotate video orientation 90°, 180°, or 270°."],
  ["Video Speed Changer", "Video Tools", "media", "video-proc", "Adjust playback speed from 0.25× to 4×."],
  ["Video Thumbnail Maker", "Video Tools", "media", "video-thumb", "Seek to any frame and download a crisp PNG thumbnail."],
  ["Video Watermark Remover", "Video Tools", "media", "video-proc", "Crop or blur corner watermark areas on video."],
  ["Add Watermark to Video", "Video Tools", "media", "video-proc", "Overlay text watermark on video canvas."],
  ["MP4 to WEBM", "Video Tools", "media", "video-proc", "Record/transcode MP4 playback to WebM in browser."],
  ["WEBM to MP4", "Video Tools", "media", "video-proc", "Inspect and play WebM video streams."],
  ["MOV to MP4", "Video Tools", "media", "video-proc", "Inspect and play MOV video files."],
  ["Video Subtitle Extractor", "Video Tools", "text", "find-replace", "Parse and clean SRT/VTT subtitle text."],
  ["Subtitle Merger", "Video Tools", "text", "doc-merge", "Combine multiple SRT/VTT subtitle blocks."],
  ["Video Metadata Viewer", "Video Tools", "media", "video-meta", "Inspect video resolution, duration, and file size."],
  ["Screen Recorder", "Video Tools", "media", "screen-rec", "Record your screen + mic directly in browser as WebM."],

  // 10. Audio Tools (20)
  ["MP3 Cutter", "Audio Tools", "media", "audio-studio", "Trim audio start/end and export WAV clip."],
  ["Audio Joiner", "Audio Tools", "media", "audio-studio", "Load and play/export audio tracks."],
  ["Audio Compressor", "Audio Tools", "media", "audio-studio", "Apply dynamic range compression via Web Audio API."],
  ["Audio Converter", "Audio Tools", "media", "audio-studio", "Decode audio and export clean WAV format."],
  ["MP3 to WAV", "Audio Tools", "media", "audio-studio", "Convert MP3/audio files into uncompressed WAV."],
  ["WAV to MP3", "Audio Tools", "media", "audio-studio", "Re-sample and process WAV audio files."],
  ["MP3 to AAC", "Audio Tools", "media", "audio-studio", "Process and export audio streams."],
  ["Audio Speed Changer", "Audio Tools", "media", "audio-studio", "Change audio playback speed from 0.5× to 2×."],
  ["Audio Volume Booster", "Audio Tools", "media", "audio-studio", "Boost audio gain cleanly with Web Audio GainNode."],
  ["Audio Noise Remover", "Audio Tools", "media", "audio-studio", "Apply high-pass / low-pass filter to reduce hum."],
  ["Audio Recorder", "Audio Tools", "media", "audio-rec", "Record voice/microphone audio in browser and download."],
  ["Audio Trimmer", "Audio Tools", "media", "audio-studio", "Cut any audio segment and download WAV."],
  ["Audio Extractor", "Audio Tools", "media", "video-audio", "Extract audio from video files in browser."],
  ["Audio to Text", "Audio Tools", "text", "stt", "Transcribe spoken voice into text live."],
  ["Voice Changer", "Audio Tools", "media", "audio-studio", "Shift playback rate and filter tone in real time."],
  ["Audio Equalizer", "Audio Tools", "media", "audio-studio", "Adjust Bass, Mid, and Treble EQ bands live."],
  ["Audio Metadata Editor", "Audio Tools", "media", "video-meta", "Inspect audio duration, sample rate, and channels."],
  ["Silence Remover", "Audio Tools", "media", "audio-studio", "Trim quiet intro/outro sections from audio."],
  ["Audio Waveform Generator", "Audio Tools", "media", "audio-studio", "Visualize audio waveform on canvas from any file."],

  // 11. AI-Powered Tools (20)
  ["AI Background Remover", "AI-Powered Tools", "image", "bg-remove", "Remove image backgrounds with edge threshold control."],
  ["AI Image Upscaler", "AI-Powered Tools", "image", "resize", "Upscale image dimensions cleanly on high-DPI canvas."],
  ["AI Image Enhancer", "AI-Powered Tools", "image", "enhance", "Adjust brightness, contrast, and saturation live."],
  ["AI Photo Restoration", "AI-Powered Tools", "image", "enhance", "Enhance contrast, clarity, and tone on old photos."],
  ["AI Object Remover", "AI-Powered Tools", "image", "blur", "Blur or mask unwanted areas on an image."],
  ["AI Image Colorizer", "AI-Powered Tools", "image", "enhance", "Adjust color warmth, saturation, and tone."],
  ["AI Image Generator", "AI-Powered Tools", "ai", "ai-prompt", "Generate image prompts or connect your OpenAI/Gemini key."],
  ["AI Logo Generator", "AI-Powered Tools", "ai", "logo-gen", "Generate clean SVG/PNG monogram logos for your brand."],
  ["AI Profile Picture Maker", "AI-Powered Tools", "image", "passport", "Crop and frame square/circle profile avatars."],
  ["AI Text Summarizer", "AI-Powered Tools", "ai", "summarize", "Summarize long articles into key bullet points."],
  ["AI Grammar Fixer", "AI-Powered Tools", "ai", "grammar", "Polish grammar, capitalization, and sentence spacing."],
  ["AI Email Writer", "AI-Powered Tools", "ai", "email", "Generate professional outreach, follow-up, or support emails."],
  ["AI Resume Builder", "AI-Powered Tools", "ai", "resume", "Build a clean ATS-friendly resume and print/save as PDF."],
  ["AI Cover Letter Generator", "AI-Powered Tools", "ai", "cover-letter", "Generate tailored job cover letters in seconds."],
  ["AI Paraphrasing Tool", "AI-Powered Tools", "ai", "paraphrase", "Rewrite sentences clearly with optional AI API key."],
  ["AI Translator", "AI-Powered Tools", "ai", "translate", "Translate text using built-in AI prompt or API key."],
  ["AI YouTube Description Generator", "AI-Powered Tools", "ai", "yt-desc", "Create structured YouTube descriptions with chapters & tags."],
  ["AI Hashtag Generator", "AI-Powered Tools", "ai", "hashtags", "Generate relevant social media hashtags by niche."],
  ["AI Caption Generator", "AI-Powered Tools", "ai", "caption", "Write engaging Instagram, LinkedIn, and X captions."],
  ["AI Speech Generator", "AI-Powered Tools", "text", "tts", "Convert scripts into spoken audio using browser voices."],

  // 12. Education & Student Tools (15)
  ["Marks Calculator", "Education & Student Tools", "calc", "percentage", "Calculate total marks and subject percentages."],
  ["Attendance Calculator", "Education & Student Tools", "calc", "attendance", "Check how many classes you need for 75% attendance."],
  ["Study Timetable Maker", "Education & Student Tools", "text", "timetable", "Build a clean weekly study schedule you can print."],
  ["Exam Countdown", "Education & Student Tools", "media", "exam-countdown", "Live countdown timer to your upcoming exam date."],
  ["Random Quiz Generator", "Education & Student Tools", "text", "quiz", "Create and practice quick multiple-choice quizzes."],
  ["Flashcard Maker", "Education & Student Tools", "text", "flashcard", "Create interactive flip flashcards for revision."],
  ["Notes to PDF", "Education & Student Tools", "pdf", "text-to-pdf", "Convert typed study notes directly into a PDF."],
  ["Citation Generator", "Education & Student Tools", "text", "citation", "Format APA, MLA, and Chicago citations instantly."],
  ["Bibliography Generator", "Education & Student Tools", "text", "citation", "Build clean bibliography entries for papers."],
  ["Math Equation Solver", "Education & Student Tools", "calc", "scientific", "Evaluate algebraic and scientific math expressions."],
  ["Scientific Notation Converter", "Education & Student Tools", "calc", "sci-notation", "Convert numbers to/from scientific notation (a × 10^b)."],
  ["Roman Numeral Converter", "Education & Student Tools", "calc", "roman", "Convert between integers and Roman numerals."],

  // 13. India-Specific Tools (25)
  ["Passport Size Photo Maker", "India-Specific Tools", "image", "passport", "Generate Indian passport size (3.5×4.5 cm) photo."],
  ["Signature Resizer", "India-Specific Tools", "image", "sig-resize", "Resize signature to exact exam dimensions (140×60 px)."],
  ["Photo & Signature Joiner", "India-Specific Tools", "image", "joiner", "Combine photo and signature vertically for exam forms."],
  ["Photo Background Changer", "India-Specific Tools", "image", "bg-remove", "Replace photo background with clean white or blue."],
  ["Photo Under 20KB", "India-Specific Tools", "image", "under-20kb", "Auto-compress photo strictly under 20 KB for forms."],
  ["Photo Under 50KB", "India-Specific Tools", "image", "under-50kb", "Auto-compress photo strictly under 50 KB for portals."],
  ["Photo Under 100KB", "India-Specific Tools", "image", "under-100kb", "Auto-compress photo strictly under 100 KB."],
  ["Signature Under 10KB", "India-Specific Tools", "image", "under-10kb", "Auto-compress signature strictly under 10 KB."],
  ["Aadhaar Card PDF Tools", "India-Specific Tools", "pdf", "merge", "Merge, rotate, or split PDF pages cleanly in browser."],
  ["PAN Card Photo Resizer", "India-Specific Tools", "image", "pan-photo", "Resize photo to 213×213 px (NSDL/UTIITSL PAN spec)."],
  ["SSC Photo Resizer", "India-Specific Tools", "image", "ssc-photo", "Resize photo to SSC spec (3.5×4.5 cm, 20–50 KB)."],
  ["UPSC Photo Resizer", "India-Specific Tools", "image", "upsc-photo", "Resize photo to UPSC spec (350×350+ px, 20–300 KB)."],
  ["Railway Exam Photo Resizer", "India-Specific Tools", "image", "rrb-photo", "Resize photo to RRB spec (35×45 mm, 30–70 KB)."],
  ["Hindi Typing Tool", "India-Specific Tools", "text", "hindi-type", "Type in Romanized Hinglish and convert to Hindi Unicode."],
  ["English Typing Speed Test", "India-Specific Tools", "text", "typing-test", "1-minute typing test measuring WPM and accuracy."],
  ["Hindi Unicode Converter", "India-Specific Tools", "text", "kruti-unicode", "Convert between Kruti Dev 010 and Mangal Unicode."],
  ["Kruti Dev to Unicode", "India-Specific Tools", "text", "kruti-unicode", "Convert legacy Kruti Dev text into Unicode Hindi."],
  ["Unicode to Kruti Dev", "India-Specific Tools", "text", "unicode-kruti", "Convert Unicode Hindi text into Kruti Dev 010."],
  ["UPI QR Generator", "India-Specific Tools", "media", "upi-qr", "Create instant UPI payment QR code (GPay, PhonePe, Paytm)."],
  ["Number to Words (Indian Rupees)", "India-Specific Tools", "calc", "inr-words", "Convert numbers to Indian Rupees words (Lakh / Crore)."],
  ["Bigha to Acre Converter", "India-Specific Tools", "calc", "land-area", "Convert Bigha, Biswa, Acre, Hectare, Gaj, and Sq Ft."],
  ["Land Area Calculator", "India-Specific Tools", "calc", "land-area", "Calculate Indian land units across states."],
  ["Indian Date Format Converter", "India-Specific Tools", "calc", "indian-date", "Convert dates between DD/MM/YYYY, YYYY-MM-DD, and text."],
];

function toSlug(name: string) {
  return name
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

const seen = new Set<string>();
export const tools: ToolItem[] = rawTools.map(([name, category, engine, mode, description]) => {
  let slug = toSlug(name);
  if (seen.has(slug)) {
    slug = `${slug}-${toSlug(category.split(" ")[0])}`;
  }
  seen.add(slug);
  return { slug, name, category, engine, mode, description };
});

export const toolCount = tools.length;

export function getToolBySlug(slug: string) {
  return tools.find((t) => t.slug === slug);
}

export function toolUrl(slug: string) {
  return `/tools/${slug}/`;
}
