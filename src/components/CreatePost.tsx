"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "./ui/avatar";
import { Send, Image as ImageIcon, Plus, Loader } from "lucide-react";
import { toast } from "sonner";
import { createPost } from "@/actions/post.actions";

export default function CreatePost() {
  const [content, setContent] = useState("");
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef(null);

  const handleImageClick = () => {
    fileInputRef.current.click();
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      const reader = new FileReader();
      reader.onload = () => setImagePreview(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!content.trim() && !image) {
      toast.error("Please add some content or an image.");
      return;
    }
    setLoading(true);
    try {
      const response = await createPost(content, image);
      console.log("response", response);
      if (response?.success) {
        toast.success("Post created successfully!");
        setContent("");
        setImage(null);
        setImagePreview(null);
      } else {
        toast.error(response?.error?.message || "Failed to create post.");
      }
    } catch (error) {
      toast.error("An error occurred while creating the post.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="px-6 mb-6 bg-zinc-50 dark:bg-black">
      <form onSubmit={handleSubmit}>
        <div className="flex gap-4 mb-6">
          <Avatar>
            <AvatarImage src="" alt="User" />
            <AvatarFallback>U</AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="What's on your mind?"
              className="w-full p-2 rounded resize-none focus:outline-none bg-transparent"
              rows={3}
            />
            {imagePreview && (
              <div className="mt-4 relative">
                <Image
                  src={imagePreview}
                  alt="Preview"
                  width={400}
                  height={200}
                  className="w-full max-h-64 object-cover rounded-lg"
                />
                <button
                  type="button"
                  onClick={() => {
                    setImage(null);
                    setImagePreview(null);
                  }}
                  className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1"
                >
                  ×
                </button>
              </div>
            )}
          </div>
        </div>
        <hr className="my-6 border-zinc-200 dark:border-zinc-700" />
        <div className="flex justify-between items-center">
          <Button
            type="button"
            variant="outline"
            className="flex items-center gap-2"
            onClick={handleImageClick}
          >
            <ImageIcon size={16} />
            Photo
          </Button>
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleImageChange}
            accept="image/*"
            className="hidden"
          />
          <Button
            type="submit"
            className="flex items-center gap-2"
            disabled={loading}
          >
            {loading ? (
              <Loader size={16} className="animate-spin" />
            ) : (
              <Send size={16} />
            )}
            {loading ? "Posting..." : "Post"}
          </Button>
        </div>
      </form>
    </Card>
  );
}
