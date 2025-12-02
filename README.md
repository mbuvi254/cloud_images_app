# Cloudinary Image Upload App

This is a simple React + TypeScript + Vite app that allows users to upload images to Cloudinary.

## Features

- File upload with progress indicator
- Image preview
- Copy image URL to clipboard
- Error handling and validation
- Responsive design
- File size validation (10MB limit)
- Upload progress tracking

## Technologies Used

- React
- TypeScript
- Vite
- Cloudinary
- Axios
- Tailwind CSS
- shadcn/ui components

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Cloudinary account

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd cloud_images_app
```

2. Install dependencies:
```bash
npm install
```

### Environment Setup

1. Create a `.env` file in the root directory:
```env
VITE_CLOUD_NAME=your_cloud_name
VITE_UPLOAD_PRESET=your_upload_preset
VITE_API_KEY=your_api_key
```

2. Get your Cloudinary credentials:
   - Sign up at [Cloudinary](https://cloudinary.com)
   - Go to Dashboard → Settings → API
   - Copy your Cloud name, API Key, and API Secret

3. Create an upload preset:
   - Go to Settings → Upload
   - Click "Add upload preset"
   - Set a name (e.g., "react_uploads")
   - Configure settings and enable unsigned uploads
   - Save and use the preset name in your `.env` file

### Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run ESLint
npm run lint
```

### Package Installation Commands

```bash
# Core dependencies
npm install react react-dom
npm install @types/react @types/react-dom --save-dev

# Build tools
npm install vite @vitejs/plugin-react --save-dev
npm install typescript --save-dev

# UI Framework
npm install tailwindcss @tailwindcss/vite --save-dev
npm install class-variance-authority clsx tailwind-merge

# Components
npm install @radix-ui/react-slot @radix-ui/react-icons
npm install lucide-react

# HTTP Client
npm install axios

# Environment variables
npm install dotenv --save-dev
npm install @types/node --save-dev

# Linting
npm install eslint @eslint/js --save-dev
npm install @typescript-eslint/eslint-plugin @typescript-eslint/parser --save-dev
npm install eslint-plugin-react-hooks eslint-plugin-react-refresh --save-dev
```

### Usage

1. Start the development server:
```bash
npm run dev
```

2. Open [http://localhost:5173](http://localhost:5173) in your browser

3. Select an image file and click "Upload Image"

4. View the uploaded image and copy the URL

### Project Structure

```
src/
├── components/
│   └── ui/
│       └── ImageUpload.tsx    # Main upload component
├── App.tsx                    # Root component
├── App.css                    # Global styles
└── main.tsx                   # Entry point
```

### Configuration Files

- `vite.config.ts` - Vite configuration
- `tsconfig.json` - TypeScript configuration
- `eslint.config.js` - ESLint configuration
- `tailwind.config.js` - Tailwind CSS configuration

### Troubleshooting

#### Common Issues

1. **"Upload preset not found"**
   - Ensure the upload preset exists in your Cloudinary dashboard
   - Check spelling of the preset name in `.env`

2. **"Upload preset must be whitelisted for unsigned uploads"**
   - Configure your upload preset to allow unsigned uploads
   - Go to Settings → Upload → Edit preset → Enable unsigned uploads

3. **"process is not defined"**
   - Ensure environment variables use `VITE_` prefix
   - Restart development server after changing `.env`

4. **CORS errors**
   - Ensure your Cloudinary account allows uploads from your domain
   - Check that the upload preset is configured correctly

### Deployment

1. Build the application:
```bash
npm run build
```

2. Deploy the `dist` folder to your hosting service

3. Ensure your hosting service supports client-side uploads to Cloudinary

### Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

### License

This project is licensed under the MIT License.