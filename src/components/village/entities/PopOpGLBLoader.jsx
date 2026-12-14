import { useGLTF } from "@react-three/drei";
import { Component, Suspense, useEffect, useState } from "react";
import { useMemo } from "react";

class ModelBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

function GLBModel({ url }) {
  const { scene } = useGLTF(url);
  const clonedScene = useMemo(() => scene.clone(true), [scene]);

  useEffect(() => {
    clonedScene.traverse((node) => {
      if (node.isMesh) {
        node.castShadow = true;
        node.receiveShadow = false;
      }
    });
  }, [clonedScene]);

  return <primitive object={clonedScene} />;
}

/**
 * Chargeur universel : dès qu'un fichier .glb est déposé dans /models,
 * il remplace automatiquement le placeholder, sans changer la logique.
 */
export default function PopOpGLBLoader({ url, fallback }) {
  const [available, setAvailable] = useState(null);

  useEffect(() => {
    if (!url) {
      setAvailable(false);
      return;
    }
    let alive = true;
    setAvailable(null);

    fetch(url, { method: "HEAD" })
      .then((response) => {
        const type = response.headers.get("content-type") || "";
        if (alive) setAvailable(response.ok && !type.includes("text/html"));
      })
      .catch(() => {
        if (alive) setAvailable(false);
      });

    return () => {
      alive = false;
    };
  }, [url]);

  if (!available) return fallback;

  return (
    <ModelBoundary fallback={fallback}>
      <Suspense fallback={fallback}>
        <GLBModel url={url} />
      </Suspense>
    </ModelBoundary>
  );
}