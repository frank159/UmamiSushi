"use client";
import * as S from "./finalPageStyled";
import { useInView } from "motion/react";
import { useRef } from "react";

export default function FinalPage() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <S.MainContainer ref={ref}>
      <S.ContentContainer
        id="contato"
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <S.MobileVideoSection>
          <S.VideoBackground autoPlay muted loop playsInline>
            <source src="https://n8mld2313ljofqtt.public.blob.vercel-storage.com/telaInicial.mp4" type="video/mp4" />
          </S.VideoBackground>

          <S.AddressOverlay>
            ENDEREÇO: RUA DAS PALMEIRAS, 112 • BATEL • CURITIBA - PR
          </S.AddressOverlay>
        </S.MobileVideoSection>
      </S.ContentContainer>
    </S.MainContainer>
  );
}
