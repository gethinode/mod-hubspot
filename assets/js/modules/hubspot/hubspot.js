// load the HubScript if at least one form is defined
if (document.querySelector('.form') !== null) {
    const forms = document.querySelectorAll('.form')

    // serve the embed script from the account's data center, e.g. js-eu1.hsforms.net for region "eu1";
    // region "na1" (or a missing/invalid region) uses the default host js.hsforms.net
    const region = (forms[0].getAttribute('data-region') || '').trim().toLowerCase()
    const host = /^[a-z]{2}\d+$/.test(region) && region !== 'na1' ? `js-${region}.hsforms.net` : 'js.hsforms.net'

    const script = document.createElement('script')
    script.setAttribute('src', `https://${host}/forms/embed/v2.js`)
    script.async = false
    document.body.appendChild(script)

    // create and embed each form within the designated div element
    script.onload = () => {
        forms.forEach(form => {
            hbspt.forms.create({
                region: form.getAttribute('data-region'),
                portalId: form.getAttribute('data-portal-id'),
                formId: form.getAttribute('data-form-id'),
                target: `#${form.id}`
            })
        })
    }
}
