'use client';
import { useState } from 'react';
import { UploadCloud } from 'lucide-react';

const PostUploader = () => {
    const [media, setMedia] = useState(null);
    const [songURL, setSongURL] = useState('');
    const [preview, setPreview] = useState(null);

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const mediaUrl = URL.createObjectURL(file);
            setMedia(file);
            setPreview(mediaUrl);
        }
    };

    const handleUpload = () => {
        if (!media) return alert('Please select a video or poster.');
        alert('Post uploaded (mock)!');
        // Future: Send media + songURL to backend
    };

    return (
        <div className="bg-gray-800 p-6 rounded-xl w-full max-w-2xl shadow-lg">
            <h2 className="text-xl font-bold mb-4">Upload Your Play</h2>

            <div className="mb-4">
                <label className="block mb-1 text-sm text-gray-300">Video or Poster</label>
                <input type="file" accept="image/*,video/*" onChange={handleFileChange} className="w-full bg-gray-700 text-white p-2 rounded" />
            </div>

            <div className="mb-4">
                <label className="block mb-1 text-sm text-gray-300">Add Music (URL)</label>
                <input
                    type="text"
                    placeholder="e.g. https://example.com/song.mp3"
                    value={songURL}
                    onChange={(e) => setSongURL(e.target.value)}
                    className="w-full p-2 rounded bg-gray-700 text-white"
                />
            </div>

            {preview && (
                <div className="mb-4">
                    <p className="text-sm mb-2 text-gray-300">Preview:</p>
                    {media.type.startsWith('video') ? (
                        <video src={preview} controls className="w-full max-h-72 rounded" />
                    ) : (
                        <img src={preview} alt="preview" className="w-full max-h-72 rounded" />
                    )}

                    {songURL && (
                        <audio src={songURL} controls className="mt-2 w-full" />
                    )}
                </div>
            )}

            <button
                onClick={handleUpload}
                className="flex items-center gap-2 bg-cyan-600 hover:bg-cyan-700 text-white px-4 py-2 rounded mt-2"
            >
                <UploadCloud size={20} />
                Upload
            </button>
        </div>
    );
};

export default PostUploader;
