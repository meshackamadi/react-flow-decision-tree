# Create README.md
@"
# React Flow Decision Tree Builder

An interactive decision tree and flowchart builder built with React Flow.

![React Flow](https://img.shields.io/badge/React%20Flow-11.11.1-blue)
![React](https://img.shields.io/badge/React-18.2.0-61DAFB)
![License](https://img.shields.io/badge/License-MIT-green)

## Features

- 🎯 **Drag and drop nodes** - Easily position elements on the canvas
- 🔗 **Connect nodes** - Create relationships with animated edges
- 🎨 **Customizable styles** - Change colors, borders, and text
- 🔍 **Zoom and pan** - Navigate large diagrams effortlessly
- 🗺️ **MiniMap overview** - See the big picture at a glance
- ⚙️ **Built-in controls** - Standard diagram editor controls

## Live Demo

[View Live Demo](https://your-username.github.io/react-flow-decision-tree)

## Installation

1. Clone the repository:
\`\`\`bash
git clone https://github.com/your-username/react-flow-decision-tree.git
\`\`\`

2. Navigate to the project directory:
\`\`\`bash
cd react-flow-decision-tree
\`\`\`

3. Install dependencies:
\`\`\`bash
npm install
\`\`\`

4. Start the development server:
\`\`\`bash
npm start
\`\`\`

The app will open at [http://localhost:3000](http://localhost:3000)

## Usage

### Basic Operations
1. **Drag nodes** to reposition them
2. **Connect nodes** by dragging from connection points (handles)
3. **Zoom** using mouse wheel or trackpad
4. **Pan** by dragging the canvas background
5. **Use controls** in the bottom-right for zoom in/out and fit view

### Creating Diagrams
- Default nodes are added automatically
- Customize node labels and styles in the code
- Add more nodes by modifying the \`initialNodes\` array

## Project Structure

\`\`\`
decision-tree-builder/
├── public/                 # Static files
│   ├── index.html         # HTML template
│   └── manifest.json      # PWA manifest
├── src/                   # Source code
│   ├── App.js            # Main React Flow component
│   ├── index.js          # React entry point
│   └── index.css         # Global styles
├── package.json          # Dependencies and scripts
├── README.md             # This file
└── .gitignore            # Git ignore rules
\`\`\`

## Technologies Used

- **React 18** - UI library
- **React Flow 11** - Diagramming library
- **Create React App** - Build toolchain
- **CSS3** - Styling

## Contributing

1. Fork the repository
2. Create a feature branch (\`git checkout -b feature/amazing-feature\`)
3. Commit your changes (\`git commit -m 'Add amazing feature'\`)
4. Push to the branch (\`git push origin feature/amazing-feature\`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- [React Flow](https://reactflow.dev) for the amazing diagramming library
- [Create React App](https://create-react-app.dev) for the project setup
- Icons from [Shields.io](https://shields.io)

## Contact

Your Name - [@yourtwitter](https://twitter.com/yourtwitter) - email@example.com

Project Link: [https://github.com/your-username/react-flow-decision-tree](https://github.com/your-username/react-flow-decision-tree)
"@ > README.md

# Verify README was created
type README.md | head -20