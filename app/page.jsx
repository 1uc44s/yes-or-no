"use client";

import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function Home() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [currentScale, setCurrentScale] = useState(1);
  const [currentSize, setCurrentSize] = useState(18);
  const [currentMargin, setCurrentMargin] = useState(3);
  const [question, setQuestion] = useState([
    "Bunu sana gönderen kişiyi seviyor musun?",
    "Hadi ama ayıp oluyor?",
    "Ne?! Halamı 'hayır' diyosun?",
    "Bak şımarıyosun he...",
    "Hele birdaha tıkla bakam",
  ]);

  const currentIndexCounter = () => {
    setCurrentIndex(currentIndex + 1);
    setCurrentScale(currentScale + 0.2);
    setCurrentMargin(currentMargin + 12);
    setCurrentSize(currentSize + 10);

    if (currentIndex === question.length - 1) {
      setCurrentSize(currentSize + 100);
      setCurrentScale(currentScale + 18);
    }
  };

  useEffect(() => {
    console.log("WebSite: https://www.codecraftstudio.com.tr");
    console.log("GitHub: https://github.com/1uc44s");
    console.log("Social Account: https://www.instagram.com/0.0_lucaas/");
    console.log("Discord Account: https://discord.com/users/695594556942712872");
  }, []);

  return (
    <div className="flex flex-col min-h-screen items-center justify-center bg-orange-200">
      <h1 className="md:text-4xl text-xl mb-10 font-bold text-red-600">
        {question[currentIndex]}
      </h1>
      <div className="flex flex-row gap-7">
        <Link href={"/yupie"}>
          <Button
            size="lg"
            className={"bg-green-500 text-lg"}
            style={{
              transform: `scale(${currentScale}) `,
              margin: `${currentMargin}px`,
              fontSize: `${currentSize}px`,
            }}
          >
            Evet
          </Button>
        </Link>
        <Button
          size="lg"
          className={"bg-red-500 text-lg"}
          onClick={currentIndexCounter}
        >
          Hayır
        </Button>
      </div>
      <Image
        src={"/waiting.gif"}
        alt="bekliyorem"
        width={350}
        height={350}
        className="m-10"
      />
    </div>
  );
}
