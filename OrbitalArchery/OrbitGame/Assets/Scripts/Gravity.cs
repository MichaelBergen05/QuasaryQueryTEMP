using System.Collections;
using System.Collections.Generic;
using System.Runtime.CompilerServices;
using UnityEngine;

public class Gravity : MonoBehaviour
{
    public GameObject melt;
    public GameObject ice;
    public GameObject iceText;
    public GameObject meltText;
    public GameObject winText;
    public GameObject pendText;
    Rigidbody rb;
    PullingBodyScript attractor;
    public GameObject restartButton;
    public bool lose = false;

    [Header("Sounds")]

    public AudioClip meltSound;
    public AudioClip iceSound;
    public AudioClip launchSound;
    public AudioClip drawSound;
    public AudioClip winSound;

    public float velocityMultiplier = 6f;
    public bool aimingMode = false;
    public bool launched = false;

    LineRenderer trail;
    public int maxPositions = 500;
    public float positionRecordInterval = 0.05f;
    float recordTimer = 0f;

    AimLineScript aimLine;

    public float tooCloseDistance = 1.5f;
    public float tooFarDistance = 25f;
    public float stableOrbitTime = 8f;
    float stabilityTimer = 0f;
    bool gameOver = false;

    void Awake()
    {
        rb = GetComponent<Rigidbody>();
        rb.isKinematic = true;

        attractor = FindObjectOfType<PullingBodyScript>();
        aimLine = GetComponentInChildren<AimLineScript>();

        // Setup trail
        trail = gameObject.AddComponent<LineRenderer>();
        trail.material = new Material(Shader.Find("Sprites/Default"));
        trail.startWidth = 0.05f;
        trail.endWidth = 0.05f;
        trail.useWorldSpace = true;
        trail.positionCount = 0;
        trail.enabled = false;
    }

    void OnMouseDown()
    {
        aimingMode = true;
        AudioSource.PlayClipAtPoint(drawSound, Camera.main.transform.position, 1.5f);
    }

    //Aiming and line renderer
    void Update()
    {
        if (!aimingMode) return;

        // Raycast to the XZ plane
        Ray ray = Camera.main.ScreenPointToRay(Input.mousePosition);
        Plane groundPlane = new Plane(Vector3.up, transform.position);
        float distanceToPlane;

        Vector3 mouseWorld;

        if (groundPlane.Raycast(ray, out distanceToPlane))
        {
            mouseWorld = ray.GetPoint(distanceToPlane);
        }
        else
        {
            return; // no intersection = do nothing
        }

        // drag vector on XZ plane only
        Vector3 dragVector = transform.position - mouseWorld;
        dragVector.y = 0f; // Force no vertical component

        // Limit length (optional)
        /*float maxDrag = 3f;
        if (dragVector.magnitude > maxDrag)
            dragVector = dragVector.normalized * maxDrag;*/

        // Show the aim line
        aimLine.ShowLine(transform.position, transform.position + dragVector);

        if (Input.GetMouseButtonUp(0))
        {
            AudioSource.PlayClipAtPoint(launchSound, Camera.main.transform.position);
            aimingMode = false;
            Launch(dragVector/1.6f);
        }
    }

    void Launch(Vector3 dragVector)
    {
        aimLine.HideLine();

        rb.isKinematic = false;
        rb.velocity = dragVector * velocityMultiplier;
        rb.velocity = new Vector3(rb.velocity.x, 0f, rb.velocity.z); // enforce planar motion

        launched = true;
        trail.enabled = true;

        restartButton.SetActive(true);
    }

    void FixedUpdate()
    {
        if (!launched || gameOver) return;

        attractor.Attract(rb);

        recordTimer += Time.fixedDeltaTime;
        if (recordTimer >= positionRecordInterval)
        {
            recordTimer = 0f;

            trail.positionCount++;
            trail.SetPosition(trail.positionCount - 1, transform.position);

            if (trail.positionCount > maxPositions)
            {
                for (int i = 1; i < trail.positionCount; i++)
                    trail.SetPosition(i - 1, trail.GetPosition(i));

                trail.positionCount = maxPositions;
            }
        }

        float dist = Vector3.Distance(transform.position, attractor.transform.position);

        // LOSS CONDITIONS
        if (dist <= tooCloseDistance && !lose)
        {
            AudioSource.PlayClipAtPoint(meltSound, Camera.main.transform.position);
            melt.SetActive(true);
            pendText.SetActive(false);
            meltText.SetActive(true);
            lose = true;
        }
        else if (dist >= tooFarDistance && !lose)
        {
            AudioSource.PlayClipAtPoint(iceSound, Camera.main.transform.position);
            ice.SetActive(true);
            pendText.SetActive(false);
            iceText.SetActive(true);
            lose = true;
        }
        else
        {
            // OPTIONAL WIN CONDITION
            stabilityTimer += Time.fixedDeltaTime;
            if (stabilityTimer >= stableOrbitTime && !lose)
            {
                AudioSource.PlayClipAtPoint(winSound, Camera.main.transform.position);
                pendText.SetActive(false);
                winText.SetActive(true);
                lose = true;
            }
        }

        
    }
}
