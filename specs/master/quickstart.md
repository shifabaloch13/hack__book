# Quickstart Guide: AI/Spec-Driven Book on Physical AI & Humanoid Robotics

## Getting Started

This guide will help you set up the development environment for the AI/Spec-Driven Book on Physical AI & Humanoid Robotics project.

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn package manager
- Git
- Python (for ROS 2 examples)
- Access to ROS 2, Gazebo, Unity, and NVIDIA Isaac documentation/resources

### Setup Instructions

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd <repository-name>
   ```

2. **Install Docusaurus dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```
   This will start a local server at `http://localhost:3000` where you can view the book as you develop it.

4. **To build for production**
   ```bash
   npm run build
   ```

### Project Structure

- `docs/` - Contains all book chapters in MDX format
- `static/` - Contains images, diagrams, and other static assets
- `src/` - Custom Docusaurus components and styling
- `docusaurus.config.js` - Main Docusaurus configuration
- `sidebar.js` - Navigation sidebar configuration

### Adding a New Chapter

1. Create a new MDX file in the `docs/` directory
2. Add the required frontmatter:
   ```md
   ---
   id: chapter-title
   title: Chapter Title
   sidebar_label: Chapter Title
   ---
   ```
3. Follow the required chapter structure: Introduction → Core concepts → Examples → Summary → References
4. Add the chapter to `sidebar.js` to make it appear in the navigation

### Content Guidelines

- Write for intermediate-to-advanced AI/robotics practitioners
- Include diagrams, tables, and code snippets where appropriate
- Cite sources in APA format
- Ensure at least 40% of sources are peer-reviewed articles
- Maintain Flesch-Kincaid grade 10-12 readability
- Include practical examples using ROS 2, NVIDIA Isaac, or Unity where relevant

### Running Validation Checks

To validate that your content meets the project requirements:

1. **Check word count**: Ensure the total remains within 15,000-20,000 words
2. **Verify citations**: Check that at least 40% are peer-reviewed sources
3. **Test readability**: Use a tool to verify Flesch-Kincaid grade level
4. **Validate build**: Run `npm run build` to ensure the site builds without errors
5. **Check links**: Verify all internal and external links work correctly

### Deployment

The site is configured for deployment to GitHub Pages. The build process is automated through GitHub Actions. When you push changes to the main branch, the site will be automatically built and deployed.