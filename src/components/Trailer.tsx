import { useEffect, useRef } from "react";

type TrailerProps = { src: string; poster: string; label: string; onClose: () => void };

const Trailer = ({ src, poster, label, onClose }: TrailerProps) => {
   const dialogRef = useRef<HTMLDialogElement>(null);

   useEffect(() => {
      const dialog = dialogRef.current!;
      dialog.showModal();
      return () => dialog.close();
   }, []);

   return (
      <dialog
         ref={dialogRef}
         className="trailer"
         aria-label={label}
         onClose={onClose}
         onClick={({ target }) => target === dialogRef.current && onClose()}
      >
         <div>
            <button type="button" className="button" onClick={onClose}>
               Close
            </button>
            <video src={src} poster={poster} controls autoPlay playsInline />
         </div>
      </dialog>
   );
};

export default Trailer;
