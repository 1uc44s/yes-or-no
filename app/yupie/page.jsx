import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const YupiePage = () => {
  return (
    <div className="flex flex-col min-h-screen items-center justify-center bg-orange-200">
      <h1 className="md:text-4xl text-4xl p-10 font-bold text-red-600">
        YUPIEEEEEEEE BENDE SEVİYORE SENİ
      </h1>

      <Image
        src={"/yuppiee.gif"}
        alt="sevic-gifi"
        width={350}
        height={350}
        className="m-10"
      />
      <Link href={"/"}>
        <Button>Cikis</Button>
      </Link>
    </div>
  );
};

export default YupiePage;
