type AvatarProps = {
  name: string;
};

function Avatar({ name }: AvatarProps) {
  const iniciales = name.split(" ").map((n => n[0])).join("").toUpperCase();

  return (
    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-emerald-700 text-sm font-bold text-white">
      {iniciales}
    </div>
  );
}

export default Avatar;
