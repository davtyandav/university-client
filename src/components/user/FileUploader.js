import React, {useRef, useState} from "react";
import defaultAvatar from "../../assets/user.png";
import {setUserPhoto, uploadFile} from "../../services/api";
import {useUserPhoto} from "../../hooks/useUserPhoto";
import {useTranslation} from "../../i18n/LanguageContext";
import "../../styles/user/FileUploader.css";

const MAX_SIZE_MB = 5;

// the translation of the reason why the file cannot be a photo, or null
const findProblem = (file, t) => {
    if (!file.type.startsWith("image/")) return t('photo.chooseImage');
    if (file.size > MAX_SIZE_MB * 1024 * 1024) return t('photo.maxSize', {mb: MAX_SIZE_MB});
    return null;
};

// sizes of the avatar and of the change-photo button, which scales with it (24px minimum)
const getSizes = (size) => {
    const button = Math.max(24, Math.round(size * 0.2));
    return {
        '--photo-size': `${size}px`,
        '--button-size': `${button}px`,
        '--button-offset': `${-4 + Math.round(size * 0.04)}px`,
        '--button-font-size': `${Math.round(button * 0.5)}px`
    };
};

// Round avatar with a "change photo" button. Photo is stored on the server and linked to the user.
// Props: userId — owner of the photo; photoFileId — id of the current photo file (or null);
// editable — show the upload button (default true); size — avatar diameter in px (default 64).
const FileUploader = ({userId, photoFileId = null, editable = true, size = 64}) => {
    const {t} = useTranslation();
    const inputRef = useRef(null);
    const [uploading, setUploading] = useState(false);
    const [error, setError] = useState("");

    // Current photo (shared with the read-only avatars)
    const [photoUrl, setPhotoUrl] = useUserPhoto(photoFileId);

    const handleFileChange = async (e) => {
        const file = e.target.files[0];
        e.target.value = ""; // allow picking the same file again
        if (!file) return;

        const problem = findProblem(file, t);
        setError(problem || "");
        if (problem) return;

        setUploading(true);
        try {
            const uploaded = await uploadFile(file);   // POST /files/upload
            await setUserPhoto(userId, uploaded.id);   // link to the user
            // show the new photo right away
            setPhotoUrl(prev => {
                if (prev) URL.revokeObjectURL(prev);
                return URL.createObjectURL(file);
            });
        } catch (err) {
            console.error("Upload error:", err.response || err);
            setError(t('photo.failed'));
        } finally {
            setUploading(false);
        }
    };

    return (
        <div className="photo-uploader" style={getSizes(size)}>
            <div className="photo-frame">
                <img
                    src={photoUrl || defaultAvatar}
                    alt="avatar"
                    className={`photo-image ${uploading ? "photo-image--uploading" : ""}`}
                />
                {editable && (
                    <>
                        <button
                            type="button"
                            onClick={() => inputRef.current?.click()}
                            disabled={uploading}
                            title={t('photo.change')}
                            className="photo-button"
                        >
                            {uploading ? "…" : "📷"}
                        </button>
                        <input
                            ref={inputRef}
                            type="file"
                            accept="image/*"
                            onChange={handleFileChange}
                            className="photo-input"
                        />
                    </>
                )}
            </div>
            {error && <span className="photo-error">{error}</span>}
        </div>
    );
};

export default FileUploader;
