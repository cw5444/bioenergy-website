// app/product/[id]/page.tsx
import Link from "next/link";
import { notFound } from "next/navigation";
import { products, getProductById, CATEGORY_LABELS } from "@/lib/products";

// 정적 생성용: 모든 제품 id를 미리 등록
export function generateStaticParams() {
  return products.map((p) => ({ id: p.id }));
}

// Next.js 16: params는 Promise이므로 await 필요
export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = getProductById(id);

  if (!product) notFound();

  return (
    <main className="min-h-screen bg-white">
      {/* 상단 바 */}
      <header className="fixed top-0 w-full z-[100] bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm">
        <nav className="max-w-5xl mx-auto px-6 h-20 flex justify-between items-center">
          <Link href="/" className="flex flex-col leading-tight">
            <span className="text-2xl font-black tracking-tighter text-slate-900">Celltebah</span>
            <span className="text-[10px] text-green-700 font-bold uppercase tracking-widest">
              Bioenergy Research Center
            </span>
          </Link>
          <Link href="/#product" className="text-sm font-bold text-slate-600 hover:text-green-600">
            ← 제품 목록으로
          </Link>
        </nav>
      </header>

      <article className="max-w-5xl mx-auto px-6 pt-40 pb-24">
        {/* 제품 헤더 */}
        <div className="mb-12">
          <span className="text-[11px] font-bold uppercase tracking-widest text-green-700 bg-green-50 px-3 py-1 rounded-full border border-green-200">
            {CATEGORY_LABELS[product.cat]}
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mt-5 mb-4">
            {product.name}
          </h1>
          <p className="text-sm text-slate-500 mb-4">
            <span className="font-bold text-slate-700">주요 원료:</span> {product.src}
          </p>
          <p className="text-lg text-slate-700 leading-relaxed">{product.desc}</p>
        </div>

        {product.detail ? (
          <>
            <p className="text-lg text-slate-700 leading-relaxed bg-slate-50 border border-slate-200 rounded-2xl p-6 mb-12">
              {product.detail.summary}
            </p>

            <div className="grid md:grid-cols-2 gap-6">
              {product.detail.sections.map((sec) => (
                <section
                  key={sec.title}
                  className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm"
                >
                  <h2 className="text-xl font-bold text-green-700 mb-4">{sec.title}</h2>
                  <div className="text-slate-600 leading-relaxed whitespace-pre-line text-sm">
                    {sec.body}
                  </div>
                </section>
              ))}
            </div>
          </>
        ) : (
          <div className="text-center py-20 bg-slate-50 rounded-2xl border border-slate-200 text-slate-500">
            상세 내용을 준비 중입니다.
          </div>
        )}

        <div className="mt-16 text-center text-xs text-slate-400 border-t border-slate-200 pt-8">
          본 내용은 일반적인 제품 설명이며, 실제 물성·함량·효능은 연구 결과와 제품 사양에 따라 달라질 수 있습니다.
        </div>
      </article>
    </main>
  );
}
