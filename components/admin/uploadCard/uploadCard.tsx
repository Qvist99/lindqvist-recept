import { Card } from "@/components/ui/card";
import { useRef, useState, DragEvent, ChangeEvent } from "react";
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button";
import { TextAreaLabelGroup } from "@/components/admin/textAreaLabelGroup"

interface UploadCardProps {
    files: File[];
    onFilesChange: (files: File[]) => void;
    text: string;
    onTextChange: (text: string) => void;
    canExtract: boolean;
    extracting: boolean;
    onExtract: () => void;
    onClear: () => void;
    error: string | null;
}

const ACCEPTED_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif"];
const MAX_FILES = 6;
const MAX_FILE_MB = 5;

const sameFile = (a: File, b: File) => {
    return a.name === b.name && a.size === b.size && a.lastModified === b.lastModified
}

const formatSize = (bytes: number) => {
    return bytes < 1024 * 1024 ? `${Math.round(bytes / 1024)} kB` : `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}


export const UploadCard = ({ files, onFilesChange, text, onTextChange, canExtract, extracting, onExtract, onClear, error }: UploadCardProps) => {
    const inputRef = useRef<HTMLInputElement>(null);
    const [dragging, setDragging] = useState(false);
    const [notice, setNotice] = useState<string | null>(null);

    function addFiles(list: FileList | File[]) {
        const incoming = Array.from(list);
        const valid = incoming.filter(
            (f) => ACCEPTED_TYPES.includes(f.type) && f.size <= MAX_FILE_MB * 1024 * 1024
        );

        const fresh = valid.filter((f) => !files.some((existing) => sameFile(existing, f)));

        const merged = [...files, ...fresh];

        const skipped = incoming.length - fresh.length;

        setNotice(
            skipped > 0 || merged.length < files.length + fresh.length
                ? `Vissa filer hoppades över. Bara bilder under ${MAX_FILE_MB} MB, max ${MAX_FILES} st.`
                : null
        );

        onFilesChange(merged);
    }

    function handleDrop(e: DragEvent<HTMLButtonElement>) {
        e.preventDefault();
        setDragging(false);
        if (!extracting) {
            addFiles(e.dataTransfer.files);
        }
    }

    function handleDragOver(e: DragEvent<HTMLButtonElement>) {
        e.preventDefault();
        setDragging(true);
    }

    function handleInputChange(e: ChangeEvent<HTMLInputElement>) {
        if (e.target.files) {
            addFiles(e.target.files);
        }
        e.target.value = "";
    }

    function removeFile(index: number) {
        onFilesChange(files.filter((_, i) => i !== index));
        setNotice(null);
    }


    return (
        <Card className="gap-4 p-5 lg:sticky lg:top-6 h-fit" role="region" aria-labelledby="upload-title">
            <h2 id="upload-title" className="text-lg">Lägg till recept</h2>

            <button
                type="button"
                disabled={extracting}
                onClick={() => inputRef.current?.click()}
                onDragOver={handleDragOver}
                onDragLeave={() => setDragging(false)}
                onDrop={handleDrop}
                className={cn(
                    "cursor-pointer rounded-xl border-2 border-dashed border-border p-6 text-center text-sm text-muted-foreground transition-none",
                    "hover:bg-muted disabled:cursor-not-allowed disabled:opacity-50",
                    dragging && "border-primary bg-accent"
                )}
            >
                Släpp bilder här eller <span className="font-semibold text-foreground">bläddra</span>
                <br />
                Flera bilder av samma recept går bra
            </button>

            <input
                ref={inputRef}
                type="file"
                multiple
                accept={ACCEPTED_TYPES.join(",")}
                onChange={handleInputChange}
                className="hidden"
            />

            {notice && <p role="status" className="text-sm text-muted-foreground">{notice}</p>}


            {files.length > 0 && (
                <ul className="flex flex-col">
                    {files.map((f, i) => (
                        <li
                            key={`${f.name}-${f.size}-${f.lastModified}`}
                            className="flex items-center justify-between gap-2 text-sm"
                        >
                            <span className="truncate">
                                {f.name} <span className="text-muted-foreground">
                                    {formatSize(f.size)}
                                </span>
                            </span>

                            <Button
                                type="button"
                                variant="ghost"
                                className="h-11 cursor-pointer text-primary"
                                disabled={extracting}
                                aria-label={`Ta bort ${f.name}`}
                                onClick={() => removeFile(i)}
                            >
                                Ta bort
                            </Button>
                        </li>
                    ))}
                </ul>
            )}

            <TextAreaLabelGroup
                id="pasted-recipe"
                label="Eller klistra in receptet som text"
                value={text}
                disabled={extracting}
                onChange={(e) => onTextChange(e.target.value)}
                textAreaClassName="h-24"
            />

            {error && <p role="alert" className="text-sm text-destructive">{error}</p>}

            <Button
                type="button"
                className="h-11 cursor-pointer"
                disabled={!canExtract}
                onClick={onExtract}
            >
                {extracting ? "Läser receptet…" : "Extrahera med AI"}
            </Button>

            <Button
                type="button"
                variant="outline"
                className="h-11 cursor-pointer"
                disabled={extracting}
                onClick={onClear}
            >
                Rensa formuläret
            </Button>
        </Card>
    );
}