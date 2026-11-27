// src/lib/JsonLd.jsx - Server Component in thẻ <script type="application/ld+json">
export default function JsonLd({schemas = []}) {
    return (
        <>
            {schemas.map((schema, index) => (
                <script
                    key={index}
                    type="application/ld+json"
                    data-seo-schema="true"
                    // </script> trong chuỗi JSON sẽ đóng sớm thẻ script -> phải escape dấu "<"
                    dangerouslySetInnerHTML={{__html: JSON.stringify(schema).replace(/</g, '\\u003c')}}
                />
            ))}
        </>
    );
}
