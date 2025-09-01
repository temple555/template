import ApplianceCard from 'components/ApplianceCard'
import Container from 'components/BlogContainer'
import BlogHeader from 'components/BlogHeader'
import Layout from 'components/BlogLayout'
import IndexPageHead from 'components/IndexPageHead'
import * as demo from 'lib/demo.data'
import type { Appliance, Settings } from 'lib/sanity.queries'

export interface AppliancesPageProps {
  preview?: boolean
  loading?: boolean
  appliances: Appliance[]
  settings: Settings
}

export default function AppliancesPage(props: AppliancesPageProps) {
  const { preview, loading, appliances, settings } = props
  const { title = 'Electrodomésticos', description = [
    {
      _key: '9f1a629887fd',
      _type: 'block',
      children: [
        {
          _key: '4a58edd077880',
          _type: 'span',
          marks: [],
          text: 'Tu tienda de confianza',
        },
      ],
      markDefs: [],
      style: 'normal',
    },
  ] } = settings || {}

  return (
    <>
      <IndexPageHead settings={settings} />

      <Layout preview={preview} loading={loading}>
        <Container>
          <BlogHeader title={title} description={description} level={1} />
          {appliances.length > 0 && (
            <section>
              <div className="grid grid-cols-1 md:grid-cols-2 md:gap-x-16 lg:gap-x-32 gap-y-20 md:gap-y-32 mb-32">
                {appliances.map((appliance) => (
                  <ApplianceCard
                    key={appliance._id}
                    title={appliance.title}
                    coverImage={appliance.coverImage}
                    excerpt={appliance.excerpt}
                    slug={appliance.slug}
                  />
                ))}
              </div>
            </section>
          )}
        </Container>
      </Layout>
    </>
  )
}
