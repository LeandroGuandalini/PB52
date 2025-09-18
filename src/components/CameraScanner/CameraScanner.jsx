import { useEffect, useRef, useState } from "react";
import styles from "./CameraScanner.module.css";
import { usePlatform } from "../../hooks/usePlataform";

export default function CameraScanner({ onScan, onClose }) {
  const videoRef = useRef(null);
  const [hasPermission, setHasPermission] = useState(null);
  const platform = usePlatform();

  useEffect(() => {
    startCamera();

    return () => {
      stopCamera();
    };
  }, []);

  const startCamera = async () => {
    try {
      const constraints = {
        video: {
          facingMode: "environment",
          ...(platform === "ios"
            ? {
                width: { ideal: 1280 },
                height: { ideal: 720 },
              }
            : {}),
        },
      };

      const stream = await navigator.mediaDevices.getUserMedia(constraints);

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        setHasPermission(true);
      }
    } catch (error) {
      console.error("Erro ao acessar a câmera:", error);
      setHasPermission(false);
    }
  };

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const tracks = videoRef.current.srcObject.getTracks();
      tracks.forEach((track) => track.stop());
    }
  };

  const captureImage = () => {
    alert("Funcionalidade de escaneamento em desenvolvimento");
  };

  if (hasPermission === false) {
    return (
      <div className={styles.container}>
        <div className={styles.permissionDenied}>
          <p>Permissão para câmera negada.</p>
          <button onClick={onClose}>Fechar</button>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.cameraContainer}>
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          className={styles.video}
        />
        <div className={styles.overlay}>
          <div className={styles.scanFrame}></div>
        </div>
        <div className={styles.controls}>
          <button onClick={captureImage} className={styles.captureButton}>
            Escanear Código
          </button>
          <button onClick={onClose} className={styles.closeButton}>
            Fechar
          </button>
        </div>

        {platform === "ios" && hasPermission === null && (
          <div className={styles.iosHint}>
            <p>Toque em "Permitir" para acessar a câmera</p>
          </div>
        )}
      </div>
    </div>
  );
}
