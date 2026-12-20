export type TagVariant =
  | "flutter"
  | "three"
  | "websockets"
  | "react"
  | "redis"
  | "gray"
  | "html"
  | "css"
  | "javascript"
  | "node"
  | "next"
  | "kubernetes"
  | "postgresql"
  | "ogl"
  | "glsl"
  | "android"
  | "kotlin"
  | "compose"
  | "spring-boot"
  | "python"
  | "pytorch"
  | "opencv"
  | "mysql"
  | "firebase"
  | "streamlit"
  | "react-native"
  | "expo"
  | "typescript";

export const tagLabels = {
  flutter: "Flutter",
  three: "Three.js",
  websockets: "WebSockets",
  react: "React",
  redis: "Redis",
  gray: "Gray",
  html: "HTML",
  css: "CSS",
  javascript: "JavaScript",
  node: "Node.js",
  next: "Next.js",
  kubernetes: "Kubernetes",
  postgresql: "PostgreSQL",
  ogl: "OGL.js",
  glsl: "GLSL",
  android: "Android",
  kotlin: "Kotlin",
  compose: "Jetpack Compose",
  "spring-boot": "Spring Boot",
  python: "Python",
  pytorch: "PyTorch",
  opencv: "OpenCV",
  mysql: "MySQL",
  firebase: "Firebase",
  streamlit: "Streamlit",
  "react-native": "React Native",
  expo: "Expo",
  typescript: "TypeScript",
} as const satisfies Record<TagVariant, string>;
