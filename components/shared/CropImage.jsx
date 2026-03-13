import { useCallback, useState } from "react";
import Cropper from "react-easy-crop";
import getCroppedImg from "./cropImageHelper";
import { Button } from "@nayeshdaggula/tailify";

const CROP_AREA_ASPECT_FEATURE = 2.5 / 2;
const CROP_AREA_ASPECT_TEAM = 2.5 / 3;

export default function CropImage({ image, onClose, setCroppedImage, size }) {
    const [crop, setCrop] = useState({ x: 0, y: 0 });
    const [zoom, setZoom] = useState(1);
    const [croppedArea, setCroppedArea] = useState(null);
    const [croppedAreaPixels, setCroppedAreaPixels] = useState(null);

    const onCropComplete = useCallback((croppedArea, croppedAreaPixels) => {
        setCroppedArea(croppedArea);
        setCroppedAreaPixels(croppedAreaPixels);
    }, []);

    const handleSubmit = async () => {
        try {
            const croppedImg = await getCroppedImg(image, croppedAreaPixels);
            setCroppedImage(croppedImg);
            onClose();
        } catch (e) {
            console.error("Error cropping image:", e);
        }
    };

    return (
        <div className="flex flex-col gap-2 p-2">
            {/* <div className="cropper w-full">
                <Cropper
                    image={image}
                    aspect={size === "team" ? CROP_AREA_ASPECT_TEAM : CROP_AREA_ASPECT_FEATURE}
                    crop={crop}
                    zoom={zoom}
                    onCropChange={setCrop}
                    onZoomChange={setZoom}
                    onCropAreaChange={onCropComplete}
                />
            </div> */}
            <div className="cropper w-full relative h-[70vh] min-h-[100px]">
                <Cropper
                    image={image}
                    aspect={size === "team" ? CROP_AREA_ASPECT_TEAM : CROP_AREA_ASPECT_FEATURE}
                    crop={crop}
                    zoom={zoom}
                    onCropChange={setCrop}
                    onZoomChange={setZoom}
                    onCropComplete={onCropComplete}
                    showGrid={true} // Add grid for better alignment
                    cropShape="rect" // or "round" for circular cropping
                />
            </div>
            <div className="flex flex-row items-center justify-end gap-2 mt-2">
                <div className="flex items-center gap-2">
                    <label className="text-sm">Zoom:</label>
                    <input
                        type="range"
                        min={1}
                        max={3}
                        step={0.1}
                        value={zoom}
                        onChange={(e) => setZoom(Number(e.target.value))}
                        className="w-full"
                    />
                </div>
                <Button
                    className="cursor-pointer !bg-[#000] text-white rounded-md !text-[13px]"
                    onClick={onClose}
                >
                    Cancel
                </Button>
                <Button
                    className="cursor-pointer bg-[#044093] text-white rounded-md !px-6 !text-[13px]"
                    onClick={handleSubmit}
                >
                    Crop
                </Button>
            </div>
        </div>
    );
}
