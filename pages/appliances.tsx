import AppliancesPage from 'components/AppliancesPage'
import * as demo from 'lib/demo.data'
import { readToken } from 'lib/sanity.api'
import { getAllAppliances, getClient, getSettings } from 'lib/sanity.client'
import { Appliance, Settings } from 'lib/sanity.queries'
import { GetStaticProps } from 'next'
import type { SharedPageProps } from 'pages/_app'

interface PageProps extends SharedPageProps {
  appliances: Appliance[]
  settings: Settings
}

interface Query {
  [key: string]: string
}

export default function Page(props: PageProps) {
  const { appliances, settings, draftMode } = props

  if (draftMode) {
    // For now, we'll just return the same page for draft mode
    return <AppliancesPage appliances={appliances} settings={settings} />
  }

  return <AppliancesPage appliances={appliances} settings={settings} />
}

export const getStaticProps: GetStaticProps<PageProps, Query> = async (ctx) => {
  const { draftMode = false } = ctx
  const client = getClient(draftMode ? { token: readToken } : undefined)

  const [settings, appliances = []] = await Promise.all([
    getSettings(client),
    getAllAppliances(client),
  ])

  return {
    props: {
      appliances: appliances.length > 0 ? appliances : demo.appliances,
      settings,
      draftMode,
      token: draftMode ? readToken : '',
    },
  }
}
