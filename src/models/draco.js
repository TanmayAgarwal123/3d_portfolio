import { useGLTF } from "@react-three/drei";

// Use the Draco decoder shipped with the site (public/draco) instead of
// fetching it from Google at load time.
useGLTF.setDecoderPath("/draco/");
