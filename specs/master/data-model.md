# Data Model: AI/Spec-Driven Book on Physical AI & Humanoid Robotics

## Core Entities

### Chapter
- **id**: Unique identifier for the chapter
- **title**: Display title of the chapter
- **slug**: URL-friendly identifier
- **content**: Main body content in MDX format
- **metadata**: Frontmatter containing author, date, word count, etc.
- **references**: List of citations in APA format
- **visuals**: Associated diagrams, screenshots, and tables
- **status**: Draft, Review, Published
- **validation**: Compliance with constitution requirements (readability, source verification)

### Reference
- **id**: Unique identifier for the reference
- **type**: Peer-reviewed article, official documentation, textbook, blog post
- **title**: Full title of the source
- **authors**: List of authors
- **publication**: Journal, conference, or publisher
- **date**: Publication date
- **url**: Link to the source
- **verification**: Status of whether it meets the 40% peer-reviewed requirement
- **relevance**: How it relates to the specific chapter content

### Visual Asset
- **id**: Unique identifier for the asset
- **type**: Diagram, screenshot, table, code snippet
- **title**: Descriptive title
- **description**: Alt text and description for accessibility
- **source**: Original file path
- **format**: SVG, PNG, MDX, etc.
- **chapter_id**: Which chapter this asset belongs to
- **placement**: Where in the chapter the asset appears

### Code Example
- **id**: Unique identifier for the code example
- **language**: Python, C++, C#, etc.
- **purpose**: What the code demonstrates
- **chapter_id**: Which chapter this example belongs to
- **dependencies**: What libraries or frameworks are required
- **validation**: Whether it has been tested and confirmed to work

## Relationships

- **Chapter** contains many **Reference** entities (one-to-many)
- **Chapter** contains many **Visual Asset** entities (one-to-many)
- **Chapter** contains many **Code Example** entities (one-to-many)
- **Reference** entities are used by many **Chapter** entities (many-to-many through citations)

## Validation Rules

- Each **Chapter** must have at least 30 **Reference** entities (minimum requirement)
- At least 40% of **Reference** entities in each **Chapter** must be peer-reviewed articles
- Each **Chapter** must contain at least 5 **Visual Asset** entities (diagrams, tables, screenshots)
- Each **Chapter** must include summary, key takeaways, and references sections
- **Chapter** content must meet Flesch-Kincaid grade 10-12 readability requirements
- All **Reference** entities must be in APA format
- **Chapter** word count must be within the specified range for that chapter
- All **Code Example** entities must be validated as working