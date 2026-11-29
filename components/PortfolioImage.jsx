"use client";

import Image from "next/image";

const OPTIMIZED_REMOTE_HOSTS = new Set([
    "zsospbyifwrvqeknxlhs.supabase.co",
    "images.unsplash.com",
]);

function canOptimizeSrc(src) {
    if (!src || typeof src !== "string") return false;
    if (src.endsWith(".svg") || src.startsWith("data:")) return false;
    if (src.startsWith("/")) return true;
    try {
        const parsed = new URL(src);
        return OPTIMIZED_REMOTE_HOSTS.has(parsed.hostname);
    } catch {
        return false;
    }
}

export default function PortfolioImage({
    src,
    alt,
    fill = false,
    width,
    height,
    sizes,
    priority = false,
    className = "",
}) {
    if (!src) return null;

    const isSvg = typeof src === "string" && src.endsWith(".svg");
    const unoptimized = isSvg || !canOptimizeSrc(src);

    if (fill) {
        return (
            <Image
                src={src}
                alt={alt || ""}
                fill
                sizes={sizes || "(max-width: 768px) 100vw, 50vw"}
                priority={priority}
                unoptimized={unoptimized}
                className={className}
            />
        );
    }

    return (
        <Image
            src={src}
            alt={alt || ""}
            width={width || 1200}
            height={height || 800}
            sizes={sizes || "(max-width: 768px) 100vw, 50vw"}
            priority={priority}
            unoptimized={unoptimized}
            className={className}
        />
    );
}
