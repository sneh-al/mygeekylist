import React from 'react'

const page = async({ params }: { params: { mediaType: string } }) => {
    const { mediaType } = await params;
  return (
     <main className="container py-6">
    <h1 className="text-3xl font-bold">{mediaType}</h1>
    <p className="text-muted-foreground">This page is under construction.</p>
  </main>
  )
}

export default page